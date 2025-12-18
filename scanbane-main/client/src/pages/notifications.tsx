import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2, Bell, Shield, AlertTriangle, Info } from "lucide-react";

export default function NotificationsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isUpdating, setIsUpdating] = useState(false);

  // Notification preferences state
  const [notifications, setNotifications] = useState({
    securityAlerts: true,
    scanResults: true,
    productUpdates: false,
    tips: true
  });

  const handleToggle = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSavePreferences = () => {
    setIsUpdating(true);

    // Simulate API call
    setTimeout(() => {
      setIsUpdating(false);
      toast({
        title: "Preferences updated",
        description: "Your notification preferences have been saved"
      });
    }, 1000);
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Notifications" />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid gap-6 max-w-4xl mx-auto">
            <div className="flex items-center space-x-4">
              <div className="p-2 rounded-full bg-primary/10">
                <Bell className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Notification Settings</h1>
                <p className="text-sm text-muted-foreground">
                  Manage how and when you receive notifications
                </p>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Email Notifications</CardTitle>
                <CardDescription>
                  Control which email notifications you receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-4">
                    <Shield className="mt-0.5 h-5 w-5 text-primary" />
                    <div>
                      <Label htmlFor="security-alerts" className="font-medium">
                        Security Alerts
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Get notified about important security threats and alerts
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="security-alerts"
                    checked={notifications.securityAlerts}
                    onCheckedChange={() => handleToggle('securityAlerts')}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-4">
                    <AlertTriangle className="mt-0.5 h-5 w-5 text-yellow-500" />
                    <div>
                      <Label htmlFor="scan-results" className="font-medium">
                        Scan Results
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Receive notifications when your scans are completed
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="scan-results"
                    checked={notifications.scanResults}
                    onCheckedChange={() => handleToggle('scanResults')}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-4">
                    <Bell className="mt-0.5 h-5 w-5 text-blue-500" />
                    <div>
                      <Label htmlFor="product-updates" className="font-medium">
                        Product Updates
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Stay informed about new features and improvements
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="product-updates"
                    checked={notifications.productUpdates}
                    onCheckedChange={() => handleToggle('productUpdates')}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-4">
                    <Info className="mt-0.5 h-5 w-5 text-green-500" />
                    <div>
                      <Label htmlFor="tips" className="font-medium">
                        Security Tips & Education
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Get helpful tips and educational content about cybersecurity
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="tips"
                    checked={notifications.tips}
                    onCheckedChange={() => handleToggle('tips')}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={handleSavePreferences} disabled={isUpdating}>
                {isUpdating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Preferences"
                )}
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Notifications</CardTitle>
                <CardDescription>
                  Your most recent notifications and alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4 p-4 border rounded-md">
                    <Shield className="mt-0.5 h-5 w-5 text-green-500" />
                    <div>
                      <p className="font-medium">Scan Complete: No threats found</p>
                      <p className="text-sm text-muted-foreground">
                        Your URL scan of example.com completed successfully with no threats detected.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        5 minutes ago
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 p-4 border rounded-md">
                    <Shield className="mt-0.5 h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Security Update Available</p>
                      <p className="text-sm text-muted-foreground">
                        A new security update is available for your Cygnil application.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Yesterday
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 p-4 border rounded-md">
                    <Info className="mt-0.5 h-5 w-5 text-blue-500" />
                    <div>
                      <p className="font-medium">New Security Tip</p>
                      <p className="text-sm text-muted-foreground">
                        Learn how to protect yourself from the latest phishing techniques.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        3 days ago
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}