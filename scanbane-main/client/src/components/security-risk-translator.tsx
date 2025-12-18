import React, { useState } from "react";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Shield, AlertTriangle, Info, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Define the types matching the backend
interface SecurityRisk {
  type: string;
  description: string;
  technicalDetails: string;
  level: 'low' | 'medium' | 'high' | 'critical';
  impactedSystems?: string[];
  recommendedActions?: string[];
}

interface TranslatedRisk {
  originalRisk: SecurityRisk;
  simplifiedDescription: string;
  whatThisMeans: string;
  potentialImpact: string;
  simplifiedActions: string[];
}

export function SecurityRiskTranslator() {
  const [riskInput, setRiskInput] = useState<string>('');
  const [translatedRisk, setTranslatedRisk] = useState<TranslatedRisk | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [activeTab, setActiveTab] = useState('technical');
  const { toast } = useToast();

  // Function to get risk level color
  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'high':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'critical':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  // Function to get risk level icon
  const getRiskLevelIcon = (level: string) => {
    switch (level) {
      case 'low':
        return <Info className="h-4 w-4" />;
      case 'medium':
        return <AlertTriangle className="h-4 w-4" />;
      case 'high':
        return <AlertTriangle className="h-4 w-4" />;
      case 'critical':
        return <Shield className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  const translateRisk = async () => {
    try {
      if (!riskInput.trim()) {
        toast({
          title: "Error",
          description: "Please enter security risk details to translate.",
          variant: "destructive",
        });
        return;
      }

      setIsTranslating(true);
      setActiveTab('technical');

      // Parse the risk input as JSON
      let riskData: SecurityRisk;
      try {
        riskData = JSON.parse(riskInput);
      } catch (error) {
        toast({
          title: "Invalid JSON",
          description: "Please enter valid JSON data for the security risk.",
          variant: "destructive",
        });
        setIsTranslating(false);
        return;
      }

      // Call the API to translate the risk
      const response = await apiRequest("POST", "/api/security/translate-risk", {
        risk: riskData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to translate risk");
      }

      const result = await response.json();
      setTranslatedRisk(result.translatedRisk);
      setActiveTab('simplified');

      toast({
        title: "Translation Complete",
        description: "Security risk has been translated successfully!",
        variant: "default",
      });
    } catch (error) {
      console.error("Translation error:", error);
      toast({
        title: "Translation Failed",
        description: error instanceof Error ? error.message : "Unknown error occurred",
        variant: "destructive",
      });
    } finally {
      setIsTranslating(false);
    }
  };

  // Sample JSON to help users format their input
  const sampleJson = `{
  "type": "Cross-Site Scripting (XSS)",
  "description": "Reflected XSS vulnerability in search function",
  "technicalDetails": "User input from the search parameter is not properly sanitized before being reflected back in the search results page. This allows attackers to inject malicious JavaScript that executes in the context of other users' browsers.",
  "level": "high",
  "impactedSystems": ["Web Application", "User Accounts"],
  "recommendedActions": [
    "Implement proper output encoding for all user-controlled data",
    "Add Content-Security-Policy headers",
    "Validate and sanitize all user inputs"
  ]
}`;

  const loadSampleData = () => {
    setRiskInput(sampleJson);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Security Risk Translator</h2>
        <p className="text-muted-foreground">
          Translate technical security findings into simple, non-technical language.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Technical Risk Details</CardTitle>
            <CardDescription>
              Enter the security risk details in JSON format
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Enter security risk JSON..."
              className="min-h-[300px] font-mono text-sm"
              value={riskInput}
              onChange={(e) => setRiskInput(e.target.value)}
            />
          </CardContent>
          <CardFooter className="justify-between">
            <Button variant="outline" onClick={loadSampleData}>
              Load Sample
            </Button>
            <Button onClick={translateRisk} disabled={isTranslating}>
              {isTranslating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Translating...
                </>
              ) : (
                <>Translate Risk</>
              )}
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Translation Result</CardTitle>
            <CardDescription>
              Simplified explanation of the security risk
            </CardDescription>
          </CardHeader>
          <CardContent>
            {translatedRisk ? (
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="technical">Technical</TabsTrigger>
                  <TabsTrigger value="simplified">Simplified</TabsTrigger>
                </TabsList>
                <TabsContent value="technical" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{translatedRisk.originalRisk.type}</h3>
                      <Badge 
                        className={getRiskLevelColor(translatedRisk.originalRisk.level)}
                        variant="outline"
                      >
                        {getRiskLevelIcon(translatedRisk.originalRisk.level)}
                        <span className="ml-1 capitalize">{translatedRisk.originalRisk.level}</span>
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{translatedRisk.originalRisk.description}</p>
                    <div className="mt-2">
                      <h4 className="text-xs font-semibold uppercase text-muted-foreground">Technical Details</h4>
                      <p className="text-sm mt-1">{translatedRisk.originalRisk.technicalDetails}</p>
                    </div>

                    {translatedRisk.originalRisk.impactedSystems && translatedRisk.originalRisk.impactedSystems.length > 0 && (
                      <div className="mt-2">
                        <h4 className="text-xs font-semibold uppercase text-muted-foreground">Impacted Systems</h4>
                        <ul className="list-disc list-inside text-sm mt-1">
                          {translatedRisk.originalRisk.impactedSystems.map((system, index) => (
                            <li key={index}>{system}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {translatedRisk.originalRisk.recommendedActions && translatedRisk.originalRisk.recommendedActions.length > 0 && (
                      <div className="mt-2">
                        <h4 className="text-xs font-semibold uppercase text-muted-foreground">Recommended Actions</h4>
                        <ul className="list-disc list-inside text-sm mt-1">
                          {translatedRisk.originalRisk.recommendedActions.map((action, index) => (
                            <li key={index}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="simplified" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                      <p className="font-medium">{translatedRisk.simplifiedDescription}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold mb-1">What This Means</h4>
                      <p className="text-sm text-muted-foreground">{translatedRisk.whatThisMeans}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold mb-1">Potential Impact</h4>
                      <p className="text-sm text-muted-foreground">{translatedRisk.potentialImpact}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold mb-1">What You Can Do</h4>
                      <ul className="space-y-2 mt-2">
                        {translatedRisk.simplifiedActions.map((action, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle2 className="h-4 w-4 mr-2 text-green-500 mt-0.5" />
                            <span className="text-sm">{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            ) : (
              <div className="flex flex-col items-center justify-center h-[300px] text-center text-muted-foreground">
                <Shield className="h-12 w-12 mb-4 opacity-20" />
                <p>Enter security risk details and click "Translate Risk" to get a simplified explanation.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}