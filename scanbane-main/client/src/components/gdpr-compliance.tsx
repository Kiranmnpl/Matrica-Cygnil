import * as React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { useDeviceInfo } from "@/hooks/use-mobile";
import { PlatformAdapter } from "@/components/platform-adapter";

/**
 * GDPRConsent component handles user consent for data processing
 * This is a necessary component for GDPR compliance
 */
export function GDPRConsent({ onConsent }: { onConsent: (consented: boolean) => void }) {
  const [consented, setConsented] = React.useState(false);
  const [dialogOpen, setDialogOpen] = React.useState(true);
  const { toast } = useToast();

  // Check if consent was previously given
  React.useEffect(() => {
    const storedConsent = localStorage.getItem("gdpr-consent");
    if (storedConsent === "true") {
      setConsented(true);
      setDialogOpen(false);
      onConsent(true);
    }
  }, [onConsent]);

  const handleConsent = () => {
    localStorage.setItem("gdpr-consent", "true");
    setConsented(true);
    setDialogOpen(false);
    onConsent(true);

    toast({
      title: "Consent Saved",
      description: "Your privacy preferences have been saved.",
    });
  };

  const handleDecline = () => {
    localStorage.setItem("gdpr-consent", "false");
    setConsented(false);
    setDialogOpen(false);
    onConsent(false);

    toast({
      title: "Consent Declined",
      description: "You've opted out of data processing. Some features may be limited.",
      variant: "destructive"
    });
  };

  if (!dialogOpen && consented) {
    return null;
  }

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Privacy & Data Processing</DialogTitle>
          <DialogDescription>
            To provide secure scanning services, Cygnil needs to process certain data.
            Your consent is required under GDPR regulations.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          <div className="flex items-start space-x-3">
            <Checkbox id="essential" checked disabled />
            <div>
              <Label htmlFor="essential" className="font-medium">Essential Processing (Required)</Label>
              <p className="text-sm text-gray-500">
                Scan files and URLs to detect security threats. Temporarily store scan results
                to protect you.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox id="consent-data" checked disabled />
            <div>
              <Label htmlFor="consent-data" className="font-medium">Data Deletion (Required)</Label>
              <p className="text-sm text-gray-500">
                All downloaded and scanned files are automatically deleted after 24 hours.
                Malicious content is immediately deleted.
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleDecline}>Decline</Button>
          <Button onClick={handleConsent}>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * PrivacySettings component allows users to manage their privacy settings
 * GDPR compliance requires that users can control their data
 */
export function PrivacySettings() {
  const [analyticsEnabled, setAnalyticsEnabled] = React.useState(false);
  const [dataRetentionDays, setDataRetentionDays] = React.useState(30);
  const { toast } = useToast();

  // Load settings from local storage
  React.useEffect(() => {
    const storedAnalytics = localStorage.getItem("privacy-analytics");
    if (storedAnalytics) {
      setAnalyticsEnabled(storedAnalytics === "true");
    }

    const storedRetention = localStorage.getItem("privacy-retention");
    if (storedRetention) {
      setDataRetentionDays(parseInt(storedRetention, 10));
    }
  }, []);

  const saveSettings = () => {
    localStorage.setItem("privacy-analytics", analyticsEnabled.toString());
    localStorage.setItem("privacy-retention", dataRetentionDays.toString());

    toast({
      title: "Privacy Settings Saved",
      description: "Your privacy preferences have been updated.",
    });
  };

  return (
    <PlatformAdapter>
      <Card className="platform-card">
        <CardHeader>
          <CardTitle>Privacy Settings</CardTitle>
          <CardDescription>
            Manage how your data is used in accordance with GDPR regulations
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Data Collection</h3>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="analytics">Usage Analytics</Label>
                <p className="text-sm text-gray-500">
                  Allow collection of anonymous usage data to improve the service
                </p>
              </div>
              <Switch
                id="analytics"
                checked={analyticsEnabled}
                onCheckedChange={setAnalyticsEnabled}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="retention">Data Retention Period</Label>
              <p className="text-sm text-gray-500">
                How long to keep your scan history (in days)
              </p>
              <select
                id="retention"
                className="w-full p-2 border rounded"
                value={dataRetentionDays}
                onChange={(e) => setDataRetentionDays(parseInt(e.target.value, 10))}
              >
                <option value={7}>7 days</option>
                <option value={30}>30 days</option>
                <option value={90}>90 days</option>
                <option value={180}>180 days</option>
                <option value={365}>1 year</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Your Rights</h3>

            <p className="text-sm">
              Under GDPR, you have the following rights:
            </p>

            <ul className="text-sm list-disc pl-5 space-y-1">
              <li>Right to access your personal data</li>
              <li>Right to rectify inaccurate personal data</li>
              <li>Right to erasure ("right to be forgotten")</li>
              <li>Right to restrict processing</li>
              <li>Right to data portability</li>
              <li>Right to object to processing</li>
            </ul>

            <p className="text-sm">
              To exercise any of these rights, please contact our Data Protection Officer at
              privacy@cygnil.com
            </p>
          </div>
        </CardContent>

        <CardFooter>
          <Button onClick={saveSettings} className="w-full">Save Privacy Settings</Button>
        </CardFooter>
      </Card>
    </PlatformAdapter>
  );
}

/**
 * DownloadConsentPrompt - Shows a consent dialog before downloading any file
 */
export function DownloadConsentPrompt({
  isOpen,
  onOpenChange,
  onAccept,
  fileName,
  fileType
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAccept: () => void;
  fileName: string;
  fileType: string;
}) {
  const { deviceType, platform } = useDeviceInfo();

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Secure Download Request</DialogTitle>
          <DialogDescription>
            Cygnil will download and scan this file before allowing access:
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="bg-gray-50 p-3 rounded border">
            <p className="font-medium">{fileName}</p>
            <p className="text-sm text-gray-500">{fileType}</p>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-start gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <p className="text-sm">The file will be scanned for viruses, malware, and steganography</p>
            </div>
            <div className="flex items-start gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <p className="text-sm">If malicious content is detected, it will be deleted automatically</p>
            </div>
            <div className="flex items-start gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm">The file will only be stored for 24 hours, per GDPR requirements</p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={onAccept}>Proceed</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * DataDeletionNotice - Shown when malicious content is deleted
 */
export function DataDeletionNotice({
  isOpen,
  onOpenChange,
  fileName,
  threatType
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  fileName: string;
  threatType: string;
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-red-600">Malicious Content Deleted</DialogTitle>
          <DialogDescription>
            Cygnil has detected and removed a security threat
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="bg-red-50 border border-red-200 p-3 rounded">
            <p className="font-medium">{fileName}</p>
            <p className="text-sm text-red-600">Threat type: {threatType || "Malicious content"}</p>
          </div>

          <div className="mt-4">
            <p className="text-sm">
              In accordance with our security policy and GDPR compliance, the malicious file has been
              permanently deleted from our servers to protect your device and personal data.
            </p>
            <p className="text-sm mt-2">
              The security scan result has been recorded in your scan history, but no copy of the
              malicious content was saved.
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Understood</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function PrivacyPolicyPage() {
  return (
    <div className="container max-w-4xl py-12">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

      <p className="mb-4">
        Last updated: May 11, 2025
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-3">1. Introduction</h2>
          <p>
            Cygnil ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile applications, websites, and services (collectively, the "Service").
          </p>
          <p className="mt-2">
            Please read this Privacy Policy carefully. By using the Service, you agree to the collection and use of information in accordance with this policy.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">2. Information We Collect</h2>
          <p>
            We collect several types of information for various purposes to provide and improve our Service to you:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>
              <strong>Personal Data:</strong> While using our Service, we may ask you to provide certain personally identifiable information that can be used to contact or identify you ("Personal Data"). This may include, but is not limited to:
              <ul className="list-disc pl-6 mt-1">
                <li>Email address</li>
                <li>Username</li>
                <li>IP address</li>
              </ul>
            </li>
            <li>
              <strong>Usage Data:</strong> We may also collect information on how the Service is accessed and used ("Usage Data"). This Usage Data may include information such as your device's IP address, browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers, and other diagnostic data.
            </li>
            <li>
              <strong>Scan Data:</strong> To provide our core service functionality, we scan files, URLs, images, audio, and video content that you submit. This scan data includes metadata about the files and the results of our security analysis.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">3. Use of Data</h2>
          <p>
            Cygnil uses the collected data for various purposes:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>To provide and maintain our Service</li>
            <li>To notify you about changes to our Service</li>
            <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
            <li>To provide customer support</li>
            <li>To detect, prevent and address technical issues</li>
            <li>To scan content for security threats and malicious elements</li>
            <li>To protect you and other users from harmful content</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">4. Data Retention and Deletion</h2>
          <p>
            We retain your personal data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use your personal data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.
          </p>
          <p className="mt-2">
            <strong>Important:</strong> All downloaded files and scanned content are automatically deleted after 24 hours. Malicious content is deleted immediately after detection and notification.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">5. Your Data Protection Rights Under GDPR</h2>
          <p>
            If you are a resident of the European Union (EU) and European Economic Area (EEA), you have certain data protection rights. Cygnil aims to take reasonable steps to allow you to correct, amend, delete, or limit the use of your Personal Data.
          </p>
          <p className="mt-2">
            You have the following data protection rights:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>The right to access, update or delete the information we have on you</li>
            <li>The right of rectification - the right to have your information corrected if it is inaccurate or incomplete</li>
            <li>The right to object - the right to object to our processing of your Personal Data</li>
            <li>The right of restriction - the right to request that we restrict the processing of your personal information</li>
            <li>The right to data portability - the right to be provided with a copy of the information we have on you in a structured, machine-readable and commonly used format</li>
            <li>The right to withdraw consent - the right to withdraw your consent at any time where Cygnil relied on your consent to process your personal information</li>
          </ul>
          <p className="mt-2">
            Please note that we may ask you to verify your identity before responding to such requests.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">6. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <ul className="list-disc pl-6 mt-2">
            <li>By email: privacy@cygnil.com</li>
            <li>By visiting our website: https://www.cygnil.com/contact</li>
          </ul>
        </section>
      </div>
    </div>
  );
}