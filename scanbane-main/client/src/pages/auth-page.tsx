import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { Redirect } from "wouter";
import { Logo } from "@/components/logo";
import { Shield, Lock, Mail, User, Check, Smartphone, Monitor } from "lucide-react";
import { useMobile } from "@/hooks/use-mobile";

// Mobile platform detection helper is now moved into the component

// Login form schema for desktop
const desktopLoginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  platform: z.literal("desktop")
});

// Password reset request schema
const passwordResetRequestSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

// Password reset schema (client-side extended version of the server schema)
const passwordResetSchema = z.object({
  userId: z.number(),
  token: z.string().min(1, "Token is required"),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$/,
      "Password must include uppercase, lowercase, number and special character"
    ),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// Login form schema for mobile (OTP request)
const mobileLoginRequestSchema = z.object({
  phoneNumber: z.string().min(10, "Please enter a valid phone number"),
  platform: z.literal("mobile")
});

// OTP verification schema
const otpVerificationSchema = z.object({
  phoneNumber: z.string().min(10, "Please enter a valid phone number"),
  otp: z.string().min(6, "Please enter the 6-digit verification code"),
  platform: z.literal("mobile")
});

// Registration form schema for desktop
const desktopRegisterSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$/,
      "Password must include uppercase, lowercase, number and special character"
    ),
  email: z.string().email("Please enter a valid email address"),
  gdprConsent: z.boolean().refine((val) => val === true, {
    message: "You must accept the Privacy Policy",
  }),
  platform: z.literal("desktop")
});

// Registration form schema for mobile
const mobileRegisterSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$/,
      "Password must include uppercase, lowercase, number and special character"
    ),
  phoneNumber: z.string().min(10, "Please enter a valid phone number"),
  gdprConsent: z.boolean().refine((val) => val === true, {
    message: "You must accept the Privacy Policy",
  }),
  platform: z.literal("mobile")
});

type DesktopLoginFormValues = z.infer<typeof desktopLoginSchema>;
type MobileLoginRequestValues = z.infer<typeof mobileLoginRequestSchema>;
type OtpVerificationValues = z.infer<typeof otpVerificationSchema>;
type DesktopRegisterFormValues = z.infer<typeof desktopRegisterSchema>;
type MobileRegisterFormValues = z.infer<typeof mobileRegisterSchema>;
type PasswordResetRequestValues = z.infer<typeof passwordResetRequestSchema>;
type PasswordResetValues = z.infer<typeof passwordResetSchema>;

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<string>("login");
  const [otpRequested, setOtpRequested] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [platformType, setPlatformType] = useState<"mobile" | "desktop">("desktop");
  const [forgotPassword, setForgotPassword] = useState(false);
  const [resetToken, setResetToken] = useState<{ userId: number, token: string } | null>(null);
  const {
    loginMutation,
    registerMutation,
    requestOtpMutation,
    verifyOtpMutation,
    requestPasswordResetMutation,
    resetPasswordMutation,
    user
  } = useAuth();
  const { toast } = useToast();
  const isMobile = useMobile();

  // Set platform type based on device detection
  useEffect(() => {
    const detectMobilePlatform = () => {
      return isMobile ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    };
    setPlatformType(detectMobilePlatform() ? "mobile" : "desktop");
  }, [isMobile]);

  // We'll move the redirect after all hooks are defined

  // Desktop login form
  const desktopLoginForm = useForm<DesktopLoginFormValues>({
    resolver: zodResolver(desktopLoginSchema),
    defaultValues: {
      email: "",
      password: "",
      platform: "desktop",
    },
  });

  // Mobile login (OTP request) form
  const mobileLoginForm = useForm<MobileLoginRequestValues>({
    resolver: zodResolver(mobileLoginRequestSchema),
    defaultValues: {
      phoneNumber: "",
      platform: "mobile",
    },
  });

  // OTP verification form
  const otpVerificationForm = useForm<OtpVerificationValues>({
    resolver: zodResolver(otpVerificationSchema),
    defaultValues: {
      phoneNumber: "",
      otp: "",
      platform: "mobile",
    },
  });

  // Desktop registration form
  const desktopRegisterForm = useForm<DesktopRegisterFormValues>({
    resolver: zodResolver(desktopRegisterSchema),
    defaultValues: {
      username: "",
      password: "",
      email: "",
      gdprConsent: false,
      platform: "desktop",
    },
  });

  // Mobile registration form
  const mobileRegisterForm = useForm<MobileRegisterFormValues>({
    resolver: zodResolver(mobileRegisterSchema),
    defaultValues: {
      username: "",
      password: "",
      phoneNumber: "",
      gdprConsent: false,
      platform: "mobile",
    },
  });

  // Password reset request form
  const passwordResetRequestForm = useForm<PasswordResetRequestValues>({
    resolver: zodResolver(passwordResetRequestSchema),
    defaultValues: {
      email: "",
    },
  });

  // Password reset form
  const passwordResetForm = useForm<PasswordResetValues>({
    resolver: zodResolver(passwordResetSchema),
    defaultValues: {
      userId: resetToken?.userId || 0,
      token: resetToken?.token || "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  // Update password reset form when token changes
  useEffect(() => {
    if (resetToken) {
      passwordResetForm.setValue("userId", resetToken.userId);
      passwordResetForm.setValue("token", resetToken.token);
    }
  }, [resetToken, passwordResetForm]);

  // When OTP is requested, update the OTP verification form with the phone number
  useEffect(() => {
    if (phoneNumber) {
      otpVerificationForm.setValue("phoneNumber", phoneNumber);
    }
  }, [phoneNumber, otpVerificationForm]);

  // Desktop login handler
  const onDesktopLoginSubmit = async (data: DesktopLoginFormValues) => {
    try {
      await loginMutation.mutateAsync(data);
    } catch (error) {
      console.error("Desktop login error:", error);
      // Error is already handled in the mutation's onError
    }
  };

  // Mobile login (request OTP) handler
  const onMobileLoginSubmit = async (data: MobileLoginRequestValues) => {
    try {
      await requestOtpMutation.mutateAsync(data);
      setPhoneNumber(data.phoneNumber);
      setOtpRequested(true);
    } catch (error) {
      console.error("Mobile login error (OTP request):", error);
      // Error is already handled in the mutation's onError
    }
  };

  // OTP verification handler
  const onOtpVerificationSubmit = async (data: OtpVerificationValues) => {
    try {
      await verifyOtpMutation.mutateAsync(data);
    } catch (error) {
      console.error("OTP verification error:", error);
      // Error is already handled in the mutation's onError
    }
  };

  // Desktop registration handler
  const onDesktopRegisterSubmit = async (data: DesktopRegisterFormValues) => {
    try {
      await registerMutation.mutateAsync(data);
    } catch (error) {
      console.error("Desktop registration error:", error);
      // Error is already handled in the mutation's onError
    }
  };

  // Mobile registration handler
  const onMobileRegisterSubmit = async (data: MobileRegisterFormValues) => {
    try {
      await registerMutation.mutateAsync(data);
    } catch (error) {
      console.error("Mobile registration error:", error);
      // Error is already handled in the mutation's onError
    }
  };

  // Password reset request handler
  const onPasswordResetRequestSubmit = async (data: PasswordResetRequestValues) => {
    try {
      const response = await requestPasswordResetMutation.mutateAsync(data);

      // If we get a token (for development), store it for the reset form
      if (response.token && response.userId) {
        setResetToken({
          userId: response.userId,
          token: response.token
        });
      }
    } catch (error) {
      console.error("Password reset request error:", error);
      // Error is already handled in the mutation's onError
    }
  };

  // Password reset handler
  const onPasswordResetSubmit = async (data: PasswordResetValues) => {
    try {
      // Transform the data to match the expected format
      const resetData = {
        userId: data.userId,
        token: data.token,
        newPassword: data.newPassword
      };
      await resetPasswordMutation.mutateAsync(resetData);
      // Reset UI state
      setForgotPassword(false);
      setResetToken(null);
    } catch (error) {
      console.error("Password reset error:", error);
      // Error is already handled in the mutation's onError
    }
  };

  // Redirect if user is already logged in - moved here to avoid hook ordering issues
  if (user) {
    return <Redirect to="/" />;
  }

  return (
    <div className="flex min-h-screen">
      {/* Form Section */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-8 bg-background">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="flex justify-center">
            <Logo className="h-14 w-auto" withText />
          </div>
          <h2 className="mt-6 text-center text-2xl font-bold tracking-tight">
            {activeTab === "login" ? "Sign in to your account" : "Create a new account"}
          </h2>
          <div className="mt-3 flex justify-center gap-2">
            <Button
              variant={platformType === "desktop" ? "default" : "outline"}
              size="sm"
              onClick={() => setPlatformType("desktop")}
              className="gap-2"
            >
              <Monitor className="h-4 w-4" />
              Desktop
            </Button>
            <Button
              variant={platformType === "mobile" ? "default" : "outline"}
              size="sm"
              onClick={() => setPlatformType("mobile")}
              className="gap-2"
            >
              <Smartphone className="h-4 w-4" />
              Mobile
            </Button>
          </div>
        </div>

        <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-card px-6 py-8 shadow rounded-lg">
            <Tabs defaultValue="login" value={activeTab} onValueChange={(tab) => {
              setActiveTab(tab);
              setOtpRequested(false); // Reset OTP state when switching tabs
            }}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
              </TabsList>

              {/* LOGIN TABS */}
              <TabsContent value="login">
                {/* Password Reset Request Form */}
                {platformType === "desktop" && forgotPassword && !resetToken ? (
                  <div className="animate-fadeIn">
                    <Form {...passwordResetRequestForm}>
                      <form onSubmit={passwordResetRequestForm.handleSubmit(onPasswordResetRequestSubmit)} className="space-y-6">
                        <div className="text-center mb-4">
                          <h3 className="text-lg font-semibold">Reset Your Password</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            Enter your email to receive a password reset link
                          </p>
                        </div>

                        <FormField
                          control={passwordResetRequestForm.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                  <Input className="pl-10" type="email" placeholder="Enter your email" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="flex flex-col space-y-2 pt-2">
                          <Button
                            type="submit"
                            className="w-full"
                            disabled={requestPasswordResetMutation.isPending}
                          >
                            {requestPasswordResetMutation.isPending ? "Sending..." : "Send Reset Link"}
                          </Button>

                          <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            onClick={() => setForgotPassword(false)}
                          >
                            Back to Login
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </div>
                ) : platformType === "desktop" && resetToken ? (
                  <div className="animate-fadeIn">
                    <Form {...passwordResetForm}>
                      <form onSubmit={passwordResetForm.handleSubmit(onPasswordResetSubmit)} className="space-y-6">
                        <div className="flex flex-col space-y-2 text-center">
                          <h1 className="text-2xl font-semibold tracking-tight">
                            Welcome to Cygnil
                          </h1>
                          <p className="text-sm text-muted-foreground">
                            Sign in to manage your security and view scan reports
                          </p>
                        </div>

                        <FormField
                          control={passwordResetForm.control}
                          name="newPassword"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>New Password</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                  <Input className="pl-10" type="password" placeholder="Create a new password" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={passwordResetForm.control}
                          name="confirmPassword"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Confirm Password</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                  <Input className="pl-10" type="password" placeholder="Confirm your new password" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="flex flex-col space-y-2 pt-2">
                          <Button
                            type="submit"
                            className="w-full"
                            disabled={resetPasswordMutation.isPending}
                          >
                            {resetPasswordMutation.isPending ? "Resetting..." : "Reset Password"}
                          </Button>

                          <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            onClick={() => {
                              setForgotPassword(false);
                              setResetToken(null);
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </div>
                ) : platformType === "desktop" ? (
                  // Desktop Login Form
                  <Form {...desktopLoginForm}>
                    <form onSubmit={desktopLoginForm.handleSubmit(onDesktopLoginSubmit)} className="space-y-6">
                      <FormField
                        control={desktopLoginForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input className="pl-10" type="email" placeholder="Enter your email" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={desktopLoginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input className="pl-10" type="password" placeholder="Enter your password" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="link"
                          className="px-0"
                          disabled={loginMutation.isPending}
                          onClick={() => setForgotPassword(true)}
                        >
                          Forgot password?
                        </Button>
                      </div>

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={loginMutation.isPending}
                      >
                        {loginMutation.isPending ? "Signing in..." : "Sign in"}
                      </Button>
                    </form>
                  </Form>
                ) : (
                  // Mobile Login Flow (OTP-based)
                  <>
                    {!otpRequested ? (
                      // Step 1: Request OTP Form
                      <Form {...mobileLoginForm}>
                        <form onSubmit={mobileLoginForm.handleSubmit(onMobileLoginSubmit)} className="space-y-6">
                          <FormField
                            control={mobileLoginForm.control}
                            name="phoneNumber"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                  <PhoneInput placeholder="Enter your phone number" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <Button
                            type="submit"
                            className="w-full"
                            disabled={requestOtpMutation.isPending}
                          >
                            {requestOtpMutation.isPending ? "Sending code..." : "Send Verification Code"}
                          </Button>
                        </form>
                      </Form>
                    ) : (
                      // Step 2: Verify OTP Form
                      <Form {...otpVerificationForm}>
                        <form onSubmit={otpVerificationForm.handleSubmit(onOtpVerificationSubmit)} className="space-y-6">
                          <div className="mb-4 text-center">
                            <p className="text-sm text-muted-foreground">
                              Verification code sent to: {phoneNumber}
                            </p>
                          </div>

                          <FormField
                            control={otpVerificationForm.control}
                            name="otp"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Verification Code</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input className="pl-10" placeholder="Enter the 6-digit code" {...field} />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <div className="flex flex-col gap-3">
                            <Button
                              type="submit"
                              className="w-full"
                              disabled={verifyOtpMutation.isPending}
                            >
                              {verifyOtpMutation.isPending ? "Verifying..." : "Verify & Login"}
                            </Button>

                            <Button
                              type="button"
                              variant="outline"
                              className="w-full"
                              onClick={() => {
                                setOtpRequested(false);
                                mobileLoginForm.reset();
                              }}
                            >
                              Back
                            </Button>
                          </div>
                        </form>
                      </Form>
                    )}
                  </>
                )}
              </TabsContent>

              {/* REGISTER TABS */}
              <TabsContent value="register">
                {platformType === "desktop" ? (
                  // Desktop Registration Form
                  <Form {...desktopRegisterForm}>
                    <form onSubmit={desktopRegisterForm.handleSubmit(onDesktopRegisterSubmit)} className="space-y-6">
                      <FormField
                        control={desktopRegisterForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input className="pl-10" placeholder="Create a username" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={desktopRegisterForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email <span className="text-red-500">*</span></FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input className="pl-10" type="email" placeholder="Your email address" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={desktopRegisterForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input className="pl-10" type="password" placeholder="Create a secure password" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={desktopRegisterForm.control}
                        name="gdprConsent"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-4 border">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>
                                I agree to the <a href="/privacy-policy" className="underline text-primary">Privacy Policy</a> and GDPR data usage terms
                              </FormLabel>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={registerMutation.isPending}
                      >
                        {registerMutation.isPending ? "Creating account..." : "Create Account"}
                      </Button>
                    </form>
                  </Form>
                ) : (
                  // Mobile Registration Form
                  <Form {...mobileRegisterForm}>
                    <form onSubmit={mobileRegisterForm.handleSubmit(onMobileRegisterSubmit)} className="space-y-6">
                      <FormField
                        control={mobileRegisterForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input className="pl-10" placeholder="Create a username" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={mobileRegisterForm.control}
                        name="phoneNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number <span className="text-red-500">*</span></FormLabel>
                            <FormControl>
                              <PhoneInput placeholder="Enter phone number" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={mobileRegisterForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input className="pl-10" type="password" placeholder="Create a secure password" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={mobileRegisterForm.control}
                        name="gdprConsent"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-4 border">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>
                                I agree to the <a href="/privacy-policy" className="underline text-primary">Privacy Policy</a> and GDPR data usage terms
                              </FormLabel>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={registerMutation.isPending}
                      >
                        {registerMutation.isPending ? "Creating account..." : "Create Account"}
                      </Button>
                    </form>
                  </Form>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hidden lg:flex flex-1 bg-blue-600 text-white">
        <div className="flex flex-col justify-center p-12 max-w-2xl mx-auto">
          <div className="mb-8">
            <Logo className="h-16 w-auto" withText />
          </div>
          <h1 className="text-4xl font-bold mb-6">Advanced Cybersecurity Protection</h1>
          <p className="text-xl mb-10">
            Cygnil provides intelligent, proactive digital threat protection through advanced scanning and analysis technologies.
          </p>

          <div className="space-y-6">
            {platformType === "mobile" ? (
              <>
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-2 rounded-full">
                    <Smartphone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Mobile-Specific Protection</h3>
                    <p>Secure login with OTP verification for maximum mobile security.</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-2 rounded-full">
                    <Monitor className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Desktop-Specific Protection</h3>
                    <p>Email-based secure authentication for desktop users.</p>
                  </div>
                </div>
              </>
            )}

            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-full">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">Multi-layered Protection</h3>
                <p>Comprehensive scanning for URLs, files, images, audio and video content.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-full">
                <Check className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">Intelligent Threat Detection</h3>
                <p>AI-powered analysis for real-time detection of malware, phishing, and hidden threats.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-full">
                <Lock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">GDPR Compliant</h3>
                <p>Privacy-first design with full GDPR compliance and user data protection.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}