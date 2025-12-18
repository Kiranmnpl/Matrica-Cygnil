/**
 * URL Interceptor Service for Cygnil
 * 
 * This service intercepts URLs from various messaging apps, email clients, and platforms:
 * - Platforms: iOS, Android, Windows, macOS, iPadOS
 * - Messaging apps: Instagram, WhatsApp, Snapchat, Telegram, and others
 * - Email clients: Gmail, Outlook, Apple Mail, Thunderbird, Yahoo Mail, and others
 * 
 * Implementation Notes:
 * 1. For desktop platforms (Windows/macOS), this uses system-level URL handlers
 * 2. For mobile platforms (iOS/Android), this leverages app extensions/intents
 * 3. For email clients, it uses either browser extensions, mail app plugins, or server-side filtering
 * 4. For in-app functionality, this uses deep linking
 */

import { log } from '../vite';

// Define supported platforms
export type Platform = 'ios' | 'android' | 'windows' | 'macos' | 'linux' | 'ipados' | 'web' | 'unknown';

// Define supported messaging apps and email clients
export type MessagingApp = 'instagram' | 'whatsapp' | 'snapchat' | 'telegram' |
  'gmail' | 'outlook' | 'apple_mail' | 'yahoo_mail' | 'thunderbird' | 'protonmail' |
  'other';

/**
 * Message app and email client URL patterns for detection
 */
const APP_URL_PATTERNS: Record<MessagingApp, RegExp[]> = {
  // Messaging apps
  instagram: [
    /instagram\.com\/p\/[^\/]+/i,
    /instagram\.com\/[^\/]+/i,
    /instagram:\/\//i
  ],
  whatsapp: [
    /chat\.whatsapp\.com\/[A-Za-z0-9]+/i,
    /wa\.me\/[0-9]+/i,
    /whatsapp:\/\//i
  ],
  snapchat: [
    /snapchat\.com\/add\/[^\/]+/i,
    /snapchat:\/\//i
  ],
  telegram: [
    /t\.me\/[^\/]+/i,
    /telegram\.me\/[^\/]+/i,
    /telegram:\/\//i
  ],

  // Email clients
  gmail: [
    /mail\.google\.com/i,
    /gmail\.com/i
  ],
  outlook: [
    /outlook\.live\.com/i,
    /outlook\.office\.com/i,
    /outlook\.office365\.com/i
  ],
  apple_mail: [
    /mail\.apple\.com/i,
    /icloud\.com\/mail/i
  ],
  yahoo_mail: [
    /mail\.yahoo\.com/i,
    /ymail\.com/i
  ],
  thunderbird: [
    /thunderbird:\/\//i
  ],
  protonmail: [
    /mail\.protonmail\.com/i,
    /protonmail\.com/i
  ],

  // Fallback
  other: [
    /.+/i // Match anything else
  ]
};

/**
 * Detect which messaging app a URL is likely from
 */
export function detectMessagingApp(url: string): MessagingApp {
  for (const [app, patterns] of Object.entries(APP_URL_PATTERNS)) {
    if (patterns.some(pattern => pattern.test(url))) {
      return app as MessagingApp;
    }
  }
  return 'other';
}

/**
 * Class to handle platform-specific URL interception
 */
export class UrlInterceptor {
  private platform: Platform;

  constructor(platform?: Platform) {
    if (platform) {
      this.platform = platform;
    } else {
      // Auto-detect platform
      const sysPlatform = process.platform;
      if (sysPlatform === 'darwin') this.platform = 'macos';
      else if (sysPlatform === 'win32') this.platform = 'windows';
      else if (sysPlatform === 'linux') this.platform = 'linux';
      else this.platform = 'unknown';
    }

    // Only log if explicitly set or if valuable to know
    if (this.platform !== 'unknown') {
      log(`Initializing URL interceptor for platform: ${this.platform}`, 'url-interceptor');
    }
  }

  /**
   * Sets up URL interception for the specified platform
   * Returns configuration instructions for mobile/desktop apps
   */
  public getSetupInstructions(): string {
    switch (this.platform) {
      case 'ios':
        return this.getIosInstructions();
      case 'android':
        return this.getAndroidInstructions();
      case 'windows':
        return this.getWindowsInstructions();
      case 'macos':
        return this.getMacOsInstructions();
      case 'ipados':
        return this.getIpadOsInstructions();
      default:
        return this.getGenericInstructions();
    }
  }

  /**
   * Process an intercepted URL
   * This is called when the URL is captured by platform-specific mechanisms
   */
  public async processInterceptedUrl(url: string, sourceApp?: MessagingApp): Promise<{
    originalUrl: string;
    isSafe: boolean;
    threatType?: string;
    scanId?: string;
    sourceApp?: MessagingApp;
  }> {
    try {
      // Detect source app if not provided
      const app = sourceApp || detectMessagingApp(url);

      log(`Intercepted URL from ${app}: ${url}`, 'url-interceptor');

      // Here we would call the URL scanning service
      // For now, we'll return a placeholder result
      return {
        originalUrl: url,
        isSafe: true, // This would be determined by actual scanning
        sourceApp: app
      };
    } catch (error) {
      log(`Error processing intercepted URL: ${error}`, 'url-interceptor');
      return {
        originalUrl: url,
        isSafe: false,
        threatType: 'error'
      };
    }
  }

  /**
   * iOS setup instructions (for developers integrating Cygnil)
   */
  private getIosInstructions(): string {
    return `
# iOS URL Interception Setup

1. **App Extension Integration**:
   - Add a Share Extension to your iOS application
   - Configure Info.plist with NSExtensionActivationRule for URLs and text
   - Use the Cygnil SDK in the Share Extension to process URLs

2. **Custom URL Scheme**:
   - Register custom URL scheme 'cygnil://' in Info.plist
   - Handle incoming URLs in AppDelegate's application(_:open:options:)

3. **iOS App Clip**:
   - Create an App Clip that can be triggered when a URL is shared
   - The App Clip should send URLs to the Cygnil scanning service
    `;
  }

  /**
   * Android setup instructions (for developers integrating Cygnil)
   */
  private getAndroidInstructions(): string {
    return `
# Android URL Interception Setup

1. **Intent Filters**:
   - Add intent filters in AndroidManifest.xml to handle URLs:
   \`\`\`xml
   <intent-filter>
     <action android:name="android.intent.action.VIEW" />
     <category android:name="android.intent.category.DEFAULT" />
     <category android:name="android.intent.category.BROWSABLE" />
     <data android:scheme="http" android:host="*" />
     <data android:scheme="https" android:host="*" />
   </intent-filter>
   \`\`\`

2. **Share Target**:
   - Implement a Share Target to receive shared URLs from other apps
   - Add ACTION_SEND intent filter with MIME type text/plain

3. **Background Service**:
   - Create a background service to monitor clipboard for URLs
   - Use the Cygnil SDK to scan detected URLs
    `;
  }

  /**
   * Windows setup instructions (for developers integrating Cygnil)
   */
  private getWindowsInstructions(): string {
    return `
# Windows URL Interception Setup

1. **Protocol Handler Registration**:
   - Register for the http/https protocol handlers in the Windows Registry
   - Create a desktop shortcut with appropriate command line arguments

2. **Browser Extension**:
   - Develop a browser extension for Chrome, Firefox, and Edge
   - The extension should intercept navigation events and check URLs

3. **System Service**:
   - Create a Windows service that monitors the clipboard
   - Extract and scan URLs found in clipboard content
    `;
  }

  /**
   * macOS setup instructions (for developers integrating Cygnil)
   */
  private getMacOsInstructions(): string {
    return `
# macOS URL Interception Setup

1. **URL Handler Registration**:
   - Register as a handler for http/https schemes in Info.plist
   - Implement application(_:open:options:) in AppDelegate

2. **Browser Extension**:
   - Create browser extensions for Safari, Chrome, and Firefox
   - Extensions should scan URLs before navigation

3. **System Service**:
   - Create a background agent using LaunchAgents
   - Monitor system pasteboard for URLs and scan them
    `;
  }

  /**
   * iPadOS setup instructions (for developers integrating Cygnil)
   */
  private getIpadOsInstructions(): string {
    return `
# iPadOS URL Interception Setup

1. **Share Extension**:
   - Create a Share Extension targeting iPadOS
   - Handle rich text content to extract and scan URLs

2. **Split View Integration**:
   - Support Split View and Slide Over multitasking
   - Allow drag and drop of URLs for scanning

3. **Safari Extension**:
   - Create a Safari extension for iPadOS
   - Implement content blocking rules for known malicious sites
    `;
  }

  /**
   * Generic setup instructions (for unknown platforms)
   */
  private getGenericInstructions(): string {
    return `
# URL Interception Setup
 
Cygnil needs to be configured to intercept URLs on your device.
Please identify your platform (iOS, Android, Windows, macOS, or iPadOS) 
to receive specific setup instructions.
    `;
  }

  /**
   * Email client setup instructions
   */
  public getEmailClientInstructions(emailClient: string): string {
    switch (emailClient) {
      case 'gmail':
        return this.getGmailInstructions();
      case 'outlook':
        return this.getOutlookInstructions();
      case 'apple_mail':
        return this.getAppleMailInstructions();
      case 'thunderbird':
        return this.getThunderbirdInstructions();
      case 'yahoo_mail':
        return this.getYahooMailInstructions();
      case 'protonmail':
        return this.getProtonMailInstructions();
      default:
        return this.getGenericEmailInstructions();
    }
  }

  /**
   * Gmail setup instructions
   */
  private getGmailInstructions(): string {
    return `
# Gmail URL Interception Setup

1. **Browser Extension Installation**:
   - Install the Cygnil browser extension for Chrome, Firefox, or Safari
   - Grant the extension permission to scan links in Gmail

2. **Gmail API Integration** (for enterprise users):
   - Enable the Gmail API in Google Cloud Console
   - Configure the Cygnil Enterprise server with OAuth credentials
   - Set up mail filtering rules to route suspicious links through Cygnil

3. **Gmail Filter Setup**:
   - Create custom filters to automatically route suspicious emails to a dedicated folder
   - Enable ScamBane link preview features
    `;
  }

  /**
   * Outlook setup instructions
   */
  private getOutlookInstructions(): string {
    return `
# Outlook URL Interception Setup

1. **Outlook Add-in Installation**:
   - Install the ScamBane add-in from the Microsoft AppSource
   - Grant necessary permissions for link scanning

2. **Microsoft 365 Integration** (for enterprise users):
   - Configure Exchange Online Protection to work with ScamBane
   - Set up mail flow rules in the Exchange admin center
   - Enable Advanced Threat Protection integration

3. **Client-side Configuration**:
   - Enable "Check links before opening" in Outlook settings
   - Configure junk email settings to work with ScamBane
    `;
  }

  /**
   * Apple Mail setup instructions
   */
  private getAppleMailInstructions(): string {
    return `
# Apple Mail URL Interception Setup

1. **Mail Extension Setup**:
   - Install the ScamBane Mail extension from the App Store
   - Enable it in Mail preferences under Extensions
   - Grant necessary permissions for link scanning

2. **System-level Integration**:
   - Enable Mail Privacy Protection in Mail settings
   - Configure ScamBane to integrate with this feature
   - Set permission in System Preferences > Security & Privacy

3. **iCloud Mail Settings**:
   - Sign in to iCloud.com and update mail rules
   - Enable link protection features
   - Configure forwarding settings if necessary
    `;
  }

  /**
   * Thunderbird setup instructions
   */
  private getThunderbirdInstructions(): string {
    return `
# Thunderbird URL Interception Setup

1. **Add-on Installation**:
   - Install the ScamBane add-on from Thunderbird Add-ons Manager
   - Restart Thunderbird after installation
   - Configure scanning preferences in the add-on settings

2. **Message Filtering Setup**:
   - Create message filters to automatically process messages with links
   - Set up ScamBane tagging for suspicious messages
   - Configure handling of different threat levels

3. **Security Settings**:
   - Update security settings in Preferences > Privacy & Security
   - Enable "Block loading remote content" for unknown senders
   - Configure ScamBane to scan before remote content is loaded
    `;
  }

  /**
   * Yahoo Mail setup instructions
   */
  private getYahooMailInstructions(): string {
    return `
# Yahoo Mail URL Interception Setup

1. **Browser Extension Setup**:
   - Install the ScamBane browser extension
   - Grant permission to operate with Yahoo Mail
   - Configure scanning settings in the extension preferences

2. **Account Security Settings**:
   - Update Yahoo Mail security settings
   - Enable automatic scanning of links in messages
   - Configure suspicious message handling

3. **Custom Filters**:
   - Create mail filters to handle messages by threat level
   - Set up ScamBane notification preferences
   - Configure how intercepted links are displayed
    `;
  }

  /**
   * ProtonMail setup instructions
   */
  private getProtonMailInstructions(): string {
    return `
# ProtonMail URL Interception Setup

1. **Bridge Configuration** (for secure integration):
   - Set up ProtonMail Bridge application
   - Configure ScamBane to work with the Bridge
   - Enable encrypted scanning of message content

2. **Browser Extension**:
   - Install the ScamBane browser extension
   - Configure permissions for the ProtonMail web interface
   - Set up link scanning preferences

3. **Security Settings**:
   - Update ProtonMail security settings
   - Configure link confirmation preferences
   - Set up custom handling for external content
    `;
  }

  /**
   * Generic email client instructions
   */
  private getGenericEmailInstructions(): string {
    return `
# Email URL Interception Setup

1. **Browser Extension**:
   - Install the ScamBane browser extension
   - Enable mail client permissions
   - Configure scanning settings

2. **General Email Security Best Practices**:
   - Do not click links from unknown senders
   - Inspect the actual URL destination before clicking
   - Use ScamBane to verify links before visiting them

3. **Email Client Configuration**:
   - Disable automatic loading of remote content
   - Enable spam filtering features
   - Set up message rules to handle suspicious content
    `;
  }
}

// Export a default instance for convenience
export const urlInterceptor = new UrlInterceptor();