import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDeviceInfo } from "@/hooks/use-mobile";
import { PlatformAdapter, getPlatformSpecificText } from "@/components/platform-adapter";
import { apiRequest } from "@/lib/queryClient";
import { Loader2, Shield, AlertTriangle, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

/**
 * URL Interceptor Demo Component 
 * Showcases how URLs from different messaging apps are intercepted on various platforms
 */
export function UrlInterceptorDemo() {
  const { deviceType, platform } = useDeviceInfo();
  const [url, setUrl] = React.useState("");
  const [sourceApp, setSourceApp] = React.useState("whatsapp");
  const [isScanning, setIsScanning] = React.useState(false);
  const [setupInstructions, setSetupInstructions] = React.useState("");
  const [scanResult, setScanResult] = React.useState<any>(null);
  const { toast } = useToast();

  // Get setup instructions for current platform
  React.useEffect(() => {
    const getInstructions = async () => {
      try {
        const response = await apiRequest("GET", `/api/url-interceptor/setup/${platform}`);
        const data = await response.json();
        setSetupInstructions(data.instructions);
      } catch (error) {
        console.error("Failed to get setup instructions:", error);
      }
    };

    getInstructions();
  }, [platform]);

  const handleInterceptUrl = async () => {
    if (!url) {
      toast({
        title: "URL Required",
        description: "Please enter a URL to scan",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsScanning(true);
      setScanResult(null);

      const response = await apiRequest("POST", "/api/url-interceptor/process", {
        url,
        platform,
        sourceApp
      });

      const result = await response.json();
      setScanResult(result);

      toast({
        title: result.result === "malicious" ? "Threat Detected!" : "URL Checked",
        description: result.result === "malicious"
          ? `This URL from ${sourceApp} is dangerous. ${result.details.explanation}`
          : `No threats found in this URL from ${sourceApp}`,
        variant: result.result === "malicious" ? "destructive" : "default"
      });
    } catch (error) {
      console.error("URL interception error:", error);
      toast({
        title: "Scan Failed",
        description: "Could not process the URL. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsScanning(false);
    }
  };

  // Platform-specific example URLs
  const exampleUrls = {
    whatsapp: "https://chat.whatsapp.com/AbCdEfGhIjKl",
    instagram: "https://instagram.com/cygnil",
    snapchat: "https://snapchat.com/add/cygnil",
    telegram: "https://t.me/cygnil",
  };

  // Load an example URL based on selected app
  const loadExampleUrl = () => {
    setUrl(exampleUrls[sourceApp as keyof typeof exampleUrls] || "");
  };

  return (
    <PlatformAdapter className="space-y-6">
      <Card className="platform-card">
        <CardHeader>
          <CardTitle>URL Interceptor</CardTitle>
          <CardDescription>
            Intercept and scan URLs from messaging apps on {getPlatformSpecificText({
              ios: "iOS",
              android: "Android",
              windows: "Windows",
              macos: "macOS",
              ipados: "iPadOS",
              fallback: "your device"
            })}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="scanner" className="w-full">
            <TabsList className="grid grid-cols-2">
              <TabsTrigger value="scanner">Scan URL</TabsTrigger>
              <TabsTrigger value="setup">Setup Guide</TabsTrigger>
            </TabsList>

            <TabsContent value="scanner" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="source-app">Select Messaging App</Label>
                <Select
                  defaultValue={sourceApp}
                  onValueChange={setSourceApp}
                >
                  <SelectTrigger id="source-app">
                    <SelectValue placeholder="Select messaging app" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="snapchat">Snapchat</SelectItem>
                    <SelectItem value="telegram">Telegram</SelectItem>
                    <SelectItem value="other">Other App</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="url">Enter URL from {sourceApp}</Label>
                <div className="flex gap-2">
                  <Input
                    id="url"
                    placeholder="Enter URL to scan"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                  <Button variant="outline" onClick={loadExampleUrl}>Example</Button>
                </div>
              </div>

              <Button
                onClick={handleInterceptUrl}
                disabled={isScanning || !url}
                className="w-full"
              >
                {isScanning ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Shield className="mr-2 h-4 w-4" />
                    Scan URL
                  </>
                )}
              </Button>

              {scanResult && (
                <Card className={`mt-4 ${scanResult.result === "malicious" ? "bg-red-50 border-red-200" :
                    scanResult.result === "suspicious" ? "bg-yellow-50 border-yellow-200" :
                      "bg-green-50 border-green-200"
                  }`}>
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      {scanResult.result === "malicious" ? (
                        <AlertTriangle className="h-6 w-6 text-red-500 flex-shrink-0" />
                      ) : scanResult.result === "suspicious" ? (
                        <AlertTriangle className="h-6 w-6 text-yellow-500 flex-shrink-0" />
                      ) : (
                        <Check className="h-6 w-6 text-green-500 flex-shrink-0" />
                      )}
                      <div>
                        <h3 className="font-medium mb-1">
                          {scanResult.result === "malicious" ? "Dangerous URL Detected" :
                            scanResult.result === "suspicious" ? "Suspicious URL" :
                              "Safe URL"}
                        </h3>
                        <p className="text-sm">
                          {scanResult.details?.explanation ||
                            "This URL has been analyzed by Cygnil."}
                        </p>
                        <p className="text-xs mt-2 text-gray-500">
                          Source: {scanResult.interceptedFrom?.app || sourceApp} on {scanResult.interceptedFrom?.platform || platform}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="setup" className="space-y-4">
              <div className="prose prose-sm max-w-none">
                <h3>How to Setup URL Interception on {platform.toUpperCase()}</h3>
                <pre className="bg-gray-50 p-4 rounded border text-xs whitespace-pre-wrap">
                  {setupInstructions || "Loading setup instructions..."}
                </pre>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </PlatformAdapter>
  );
}