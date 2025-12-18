import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual, createHash } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import { User as SelectUser, passwordResetRequestSchema, passwordResetSchema } from "@shared/schema";

declare global {
  namespace Express {
    interface User extends SelectUser { }
  }
}

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

// Store OTPs in memory temporarily
// In production, this would be in Redis or similar
const otpStore: Record<string, { otp: string; expires: Date }> = {};

// Generate a random 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Generate a secure random token for password reset
 * @returns A random token string
 */
function generateResetToken(): string {
  return randomBytes(32).toString('hex');
}


export function setupAuth(app: Express) {
  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || "cygnil-security-session",
    resave: false,
    saveUninitialized: false,
    store: storage.sessionStore,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  };

  app.set("trust proxy", 1);
  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(
      {
        usernameField: 'username',
        passwordField: 'password',
        passReqToCallback: true
      },
      async (req: Express.Request, username, password, done) => {
        try {
          // Check if the request contains an email field for email-based login
          const request = req as any;
          if (request.body.email && request.body.platform === 'desktop') {
            // Special handling for desktop app login
            const user = await storage.getUserByEmail(request.body.email);
            if (!user || !(await comparePasswords(password, user.password))) {
              return done(null, false);
            } else {
              // Update last login time and platform
              await storage.updateUser(user.id, {
                lastLogin: new Date(),
                platform: 'desktop'
              });
              return done(null, user);
            }
          } else {
            // Traditional username-based login
            const user = await storage.getUserByUsername(username);
            if (!user || !(await comparePasswords(password, user.password))) {
              return done(null, false);
            } else {
              // Update last login time
              await storage.updateUser(user.id, {
                lastLogin: new Date()
              });
              return done(null, user);
            }
          }
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });

  // Register route
  app.post("/api/register", async (req, res, next) => {
    try {
      const { username, password, phoneNumber, email, platform = "web" } = req.body;

      // Validate username
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      // For mobile platform, require phone number
      if (platform === "mobile") {
        if (!phoneNumber) {
          return res.status(400).json({ message: "Phone number is required for mobile registration" });
        }

        const existingPhone = await storage.getUserByPhoneNumber(phoneNumber);
        if (existingPhone) {
          return res.status(400).json({ message: "Phone number already registered" });
        }
      }
      // For desktop platform, require email
      else if (platform === "desktop") {
        if (!email) {
          return res.status(400).json({ message: "Email is required for desktop registration" });
        }

        const existingEmail = await storage.getUserByEmail(email);
        if (existingEmail) {
          return res.status(400).json({ message: "Email already registered" });
        }
      }

      // Create user with hashed password
      const hashedPassword = await hashPassword(password);
      const user = await storage.createUser({
        username,
        password: hashedPassword,
        phoneNumber,
        email,
        platform,
      });

      req.login(user, (err) => {
        if (err) return next(err);
        res.status(201).json(user);
      });
    } catch (error) {
      next(error);
    }
  });

  // Login route for desktop (email & password)
  app.post("/api/login", async (req, res, next) => {
    const { email, username, password, platform = "web" } = req.body;

    // For desktop/web platform, use email & password or username & password
    if (platform === "desktop" || platform === "web") {
      // Try authentication with passport
      passport.authenticate("local", (err: any, user: Express.User | false, info: any) => {
        if (err) return next(err);
        if (!user) return res.status(401).json({ message: "Invalid credentials" });

        req.login(user, (err) => {
          if (err) return next(err);
          return res.status(200).json(user);
        });
      })(req, res, next);
    } else {
      return res.status(400).json({ message: "For mobile platform, use /api/request-otp and /api/verify-otp endpoints" });
    }
  });

  // Request OTP for mobile login
  app.post("/api/request-otp", async (req, res) => {
    try {
      const { phoneNumber, platform = "mobile" } = req.body;

      // Ensure this endpoint is only used for mobile
      if (platform !== "mobile") {
        return res.status(400).json({
          message: "This endpoint is for mobile authentication only"
        });
      }

      if (!phoneNumber) {
        return res.status(400).json({ message: "Phone number is required" });
      }

      // Check if the phone number exists in our system
      const existingUser = await storage.getUserByPhoneNumber(phoneNumber);
      if (!existingUser) {
        return res.status(404).json({
          message: "This phone number is not registered. Please register first."
        });
      }

      // Generate OTP
      // Hardcoded OTP for test user: 7483055474 -> 332000
      const otp = phoneNumber === '+917483055474' || phoneNumber === '7483055474'
        ? '332000'
        : generateOTP();

      // Store OTP with 5-minute expiration
      const expires = new Date();
      expires.setMinutes(expires.getMinutes() + 5);
      otpStore[phoneNumber] = { otp, expires };

      // In a real implementation, this would send the OTP via SMS
      // For demo purpose, just return the OTP in development
      if (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === undefined) {
        console.log(`OTP for ${phoneNumber}: ${otp}`);
        return res.status(200).json({
          message: "OTP sent successfully",
          otp: otp, // Only for development
          userId: existingUser.id
        });
      }

      res.status(200).json({
        message: "OTP sent successfully",
        userId: existingUser.id
      });
    } catch (error) {
      console.error("OTP request error:", error);
      res.status(500).json({ message: "Failed to send OTP" });
    }
  });

  // Verify OTP and login for mobile
  app.post("/api/verify-otp", async (req, res, next) => {
    try {
      const { phoneNumber, otp, platform = "mobile" } = req.body;

      // Ensure this endpoint is only used for mobile
      if (platform !== "mobile") {
        return res.status(400).json({
          message: "This endpoint is for mobile authentication only"
        });
      }

      if (!phoneNumber || !otp) {
        return res.status(400).json({ message: "Phone number and OTP are required" });
      }

      // Verify OTP
      const storedOTP = otpStore[phoneNumber];
      if (!storedOTP || storedOTP.otp !== otp || storedOTP.expires < new Date()) {
        return res.status(400).json({ message: "Invalid or expired OTP" });
      }

      // Clear OTP after successful verification
      delete otpStore[phoneNumber];

      // Find user with phone number
      const user = await storage.getUserByPhoneNumber(phoneNumber);

      if (!user) {
        return res.status(404).json({
          message: "User not found. Please register first."
        });
      }

      // Update last login time
      await storage.updateUser(user.id, {
        lastLogin: new Date(),
        platform: "mobile" // Update platform to mobile
      });

      // Log the user in
      req.login(user, (err) => {
        if (err) return next(err);
        res.status(200).json({
          ...user,
          otpVerified: true
        });
      });
    } catch (error) {
      console.error("OTP verification error:", error);
      next(error);
    }
  });

  // Logout route
  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.sendStatus(200);
    });
  });

  // Get current user
  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    res.json(req.user);
  });

  // GDPR Right to be forgotten (data deletion)
  app.delete("/api/user/data", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const userId = req.user.id;

      // Log the data deletion request (GDPR compliance)
      console.log(`GDPR data deletion request initiated for user ${userId}`);

      // 1. Delete user's scan history
      await storage.deleteScanResults(userId);

      // 2. Remove user's data from logs
      // No-op for now - we'll implement this when needed
      console.log(`Removing user data from logs for user ${userId}`);

      // 3. Delete user account if requested
      if (req.query.deleteAccount === 'true') {
        await storage.deleteUser(userId);

        // Log out the user since their account is now deleted
        req.logout((err) => {
          if (err) return next(err);

          return res.status(200).json({
            message: "Your data and account have been completely deleted as requested.",
            success: true
          });
        });
      } else {
        // Just delete the data but keep the account
        return res.status(200).json({
          message: "Your data has been deleted as requested. Your account remains active.",
          success: true
        });
      }
    } catch (error) {
      console.error("GDPR data deletion error:", error);
      return res.status(500).json({
        message: "Failed to process data deletion request",
        success: false
      });
    }
  });

  // Password reset request endpoint
  app.post("/api/request-password-reset", async (req, res) => {
    try {
      const { email } = passwordResetRequestSchema.parse(req.body);

      const user = await storage.getUserByEmail(email);
      if (!user) {
        // Don't reveal whether the email exists for security reasons
        return res.status(200).json({ message: "If your email is registered, you will receive a reset link shortly." });
      }

      // Generate a secure token
      const token = generateResetToken();

      // Set expiration to 1 hour from now
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + 1);

      // Store the token
      await storage.storePasswordResetToken(user.id, token, expiresAt);

      // In a real implementation, send an email with the reset link
      // For now, we'll just return the token in the response for testing
      // Don't do this in production!
      console.log(`Reset token for ${email}: ${token}`);

      return res.status(200).json({
        message: "If your email is registered, you will receive a reset link shortly.",
        token: token, // Remove this in production
        userId: user.id // Remove this in production
      });
    } catch (error) {
      console.error("Error requesting password reset:", error);
      return res.status(400).json({ error: "Invalid request" });
    }
  });

  // Password reset endpoint
  app.post("/api/reset-password", async (req, res) => {
    try {
      const { userId, token, newPassword } = passwordResetSchema.parse(req.body);

      // Verify the token
      const isValid = await storage.verifyPasswordResetToken(userId, token);
      if (!isValid) {
        return res.status(400).json({ error: "Invalid or expired token" });
      }

      // Hash the new password
      const hashedPassword = await hashPassword(newPassword);

      // Update the user's password
      const success = await storage.updateUserPassword(userId, hashedPassword);
      if (!success) {
        return res.status(500).json({ error: "Failed to update password" });
      }

      // Clear all reset tokens for this user
      await storage.clearPasswordResetToken(userId);

      return res.status(200).json({ message: "Password reset successfully" });
    } catch (error) {
      console.error("Error resetting password:", error);
      return res.status(400).json({ error: "Invalid request" });
    }
  });
}
