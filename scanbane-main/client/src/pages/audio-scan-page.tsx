import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ScanResultDialog } from "@/components/scan-result-dialog";
import { useAuth } from "@/hooks/use-auth";
import { UpgradeDialog } from "@/components/upgrade-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Upload, Music, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

export default function AudioScanPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [scanResult, setScanResult] = useState<any>(null);
  const [scanResultOpen, setScanResultOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [selectedAudio, setSelectedAudio] = useState<File | null>(null);
  const [audioName, setAudioName] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState(0);

  const scanMutation = useMutation({
    mutationFn: async (audio: File) => {
      const formData = new FormData();
      formData.append('media', audio);
      
      // Simulate upload progress
      const simulateProgress = () => {
        let progress = 0;
        const interval = setInterval(() => {
          progress += 5;
          setUploadProgress(Math.min(progress, 95));
          if (progress >= 95) clearInterval(interval);
        }, 100);
      };
      
      simulateProgress();
      
      const res = await apiRequest("POST", "/api/scan/media", formData);
      setUploadProgress(100);
      return res.json();
    },
    onSuccess: (data) => {
      setScanResult(data);
      setScanResultOpen(true);
      setUploadProgress(0);
    },
    onError: (error: any) => {
      setUploadProgress(0);
      if (error.message?.includes("403")) {
        // Trial limit reached
        setUpgradeOpen(true);
      } else {
        toast({
          title: "Scan Failed",
          description: error.message || "Failed to scan audio file",
          variant: "destructive",
        });
      }
    },
  });

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('audio/') && 
          !file.name.match(/\.(mp3|wav|ogg|flac|aac|m4a)$/i)) {
        toast({
          title: "Invalid file type",
          description: "Please select an audio file (MP3, WAV, OGG, FLAC, etc.)",
          variant: "destructive",
        });
        return;
      }
      
      setSelectedAudio(file);
      setAudioName(file.name);
    }
  };

  const handleScan = () => {
    if (selectedAudio) {
      scanMutation.mutate(selectedAudio);
    } else {
      toast({
        title: "No audio file selected",
        description: "Please select an audio file to scan",
        variant: "destructive",
      });
    }
  };

  const clearSelectedAudio = () => {
    setSelectedAudio(null);
    setAudioName("");
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header title="Audio Scan" />
        
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-3xl mx-auto">
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-yellow-100 text-yellow-600 mr-4">
                    <Music className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle>Audio Scan</CardTitle>
                    <CardDescription>
                      Detect steganography and hidden threats in audio files
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {!selectedAudio ? (
                    <div 
                      className="border-2 border-dashed rounded-lg p-6 text-center border-gray-300 hover:border-gray-400 transition-colors"
                      onClick={() => document.getElementById('audio-upload')?.click()}
                    >
                      <Upload className="h-10 w-10 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        Drag and drop audio file here
                      </h3>
                      <p className="text-sm text-gray-500 mb-4">
                        or click to browse files
                        <span className="text-xs block mt-1">
                          (MP3, WAV, OGG, FLAC, and other audio formats)
                        </span>
                      </p>
                      <Input
                        type="file"
                        className="hidden"
                        id="audio-upload"
                        accept="audio/*,.mp3,.wav,.ogg,.flac,.aac,.m4a"
                        onChange={handleAudioChange}
                      />
                      <Button
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          document.getElementById('audio-upload')?.click();
                        }}
                      >
                        Select Audio File
                      </Button>
                    </div>
                  ) : (
                    <div className="rounded-lg p-6 bg-gray-50 border border-gray-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="p-2 bg-yellow-100 rounded-full mr-3">
                            <Music className="h-5 w-5 text-yellow-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{audioName}</p>
                            <p className="text-sm text-gray-500">
                              {selectedAudio.size < 1024 * 1024
                                ? `${Math.round(selectedAudio.size / 1024)} KB`
                                : `${(selectedAudio.size / (1024 * 1024)).toFixed(1)} MB`}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={clearSelectedAudio}
                        >
                          Change
                        </Button>
                      </div>

                      {uploadProgress > 0 && uploadProgress < 100 && (
                        <div className="mt-4">
                          <p className="text-sm text-gray-600 mb-1">Scanning audio...</p>
                          <Progress value={uploadProgress} className="h-2" />
                        </div>
                      )}

                      <div className="mt-4">
                        <Button
                          className="w-full"
                          style={{ backgroundColor: 'rgb(234, 179, 8)' }}
                          onClick={handleScan}
                          disabled={scanMutation.isPending}
                        >
                          {scanMutation.isPending ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Scanning...
                            </>
                          ) : (
                            "Scan Audio"
                          )}
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <div className="flex">
                      <div className="p-1 bg-blue-100 rounded-full">
                        <AlertTriangle className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">Audio Security Tips</h3>
                        <ul className="mt-1 text-xs text-blue-700 list-disc list-inside">
                          <li>Avoid downloading audio files from untrusted sources</li>
                          <li>Be cautious with audio attachments in emails</li>
                          <li>Examine audio that contains unusual noise or artifacts</li>
                          <li>Keep your audio playback software updated</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">About Audio Scanning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Our audio scan technology analyzes audio files for:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                      <span className="p-1 rounded-full bg-blue-100 mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-blue-600">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </span>
                      Steganography
                    </h3>
                    <p className="text-sm text-gray-600">
                      Detects hidden information in audio files that may be used
                      to hide malicious code or sensitive data.
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                      <span className="p-1 rounded-full bg-red-100 mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-red-600">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </span>
                      Malicious Metadata
                    </h3>
                    <p className="text-sm text-gray-600">
                      Identifies suspicious information or code embedded in audio file metadata.
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                      <span className="p-1 rounded-full bg-green-100 mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-green-600">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </span>
                      Codec Safety
                    </h3>
                    <p className="text-sm text-gray-600">
                      Checks for vulnerable, obsolete, or suspicious audio codecs that
                      can be exploited by malicious actors.
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                      <span className="p-1 rounded-full bg-purple-100 mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-purple-600">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </span>
                      Frequency Analysis
                    </h3>
                    <p className="text-sm text-gray-600">
                      Examines audio frequencies for anomalies that can indicate
                      manipulation or hidden content.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
      
      <ScanResultDialog
        open={scanResultOpen}
        onOpenChange={setScanResultOpen}
        result={scanResult}
      />
      
      <UpgradeDialog
        open={upgradeOpen}
        onOpenChange={setUpgradeOpen}
      />
    </div>
  );
}