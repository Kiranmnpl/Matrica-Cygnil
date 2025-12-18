import { useState, useCallback, ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Upload, Video, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { ScanResultDialog } from "@/components/scan-result-dialog";
import { UpgradeDialog } from "@/components/upgrade-dialog";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

export default function VideoScanPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  // Controls for dialogs
  const [scanResultOpen, setScanResultOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  const scanMutation = useMutation({
    mutationFn: async (video: File) => {
      const formData = new FormData();
      formData.append('media', video);
      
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
      toast({
        title: "Error",
        description: error.message || "Failed to scan video",
        variant: "destructive",
      });
      setUploadProgress(0);
    },
  });

  // Define a function to get scan limit
  const getScanLimit = useCallback(() => {
    return user?.scansLimit ?? 10; // Default to 10 if not defined
  }, [user?.scansLimit]);

  const handleFileChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    // Check if free user has reached scan limit
    if (user?.subscriptionTier === 'free' && (user?.scansUsed || 0) >= getScanLimit()) {
      setUpgradeOpen(true);
      return;
    }
    
    const file = e.target.files?.[0];
    if (!file) return;

    // Check if the file is a video
    if (!file.type.startsWith('video/')) {
      toast({
        title: "Invalid File",
        description: "Please select a valid video file",
        variant: "destructive",
      });
      return;
    }

    // Create preview URL
    const fileUrl = URL.createObjectURL(file);
    setSelectedVideo(file);
    setPreviewUrl(fileUrl);
  }, [toast, user, getScanLimit]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    
    // Check if free user has reached scan limit
    if (user?.subscriptionTier === 'free' && (user?.scansUsed || 0) >= getScanLimit()) {
      setUpgradeOpen(true);
      return;
    }
    
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    // Check if the file is a video
    if (!file.type.startsWith('video/')) {
      toast({
        title: "Invalid File",
        description: "Please select a valid video file",
        variant: "destructive",
      });
      return;
    }

    // Create preview URL
    const fileUrl = URL.createObjectURL(file);
    setSelectedVideo(file);
    setPreviewUrl(fileUrl);
  }, [toast, user, getScanLimit]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleScanClick = useCallback(() => {
    if (selectedVideo) {
      scanMutation.mutate(selectedVideo);
    }
  }, [selectedVideo, scanMutation]);

  const renderScanStatus = useCallback(() => {
    if (!scanResult) return null;
    
    const getStatusIcon = () => {
      switch (scanResult.result) {
        case 'safe':
          return <CheckCircle className="h-16 w-16 text-secondary-600" />;
        case 'malicious':
          return <XCircle className="h-16 w-16 text-destructive" />;
        case 'suspicious':
          return <AlertTriangle className="h-16 w-16 text-yellow-500" />;
        default:
          return null;
      }
    };
    
    const getStatusClass = () => {
      switch (scanResult.result) {
        case 'safe':
          return 'bg-green-100 text-secondary-600';
        case 'malicious':
          return 'bg-red-100 text-destructive';
        case 'suspicious':
          return 'bg-yellow-100 text-yellow-500';
        default:
          return 'bg-green-100 text-secondary-600';
      }
    };
    
    const getMessage = () => {
      switch (scanResult.result) {
        case 'safe':
          return 'No threats detected in this video';
        case 'malicious':
          return `Malicious content detected: ${scanResult.threatType || 'Unknown threat'}`;
        case 'suspicious':
          return `Suspicious content detected: ${scanResult.threatType || 'Unknown behavior'}`;
        default:
          return 'Scan completed';
      }
    };
    
    return (
      <div className="mt-5 text-center">
        <div className={`p-3 inline-flex rounded-full ${getStatusClass()} mb-2`}>
          {getStatusIcon()}
        </div>
        <p className="font-medium">{getMessage()}</p>
      </div>
    );
  }, [scanResult]);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header title="Video Scan" />
        
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Video Scan</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Scan videos for steganography and other security threats
              </p>
              {/* Mobile notice */}
              <div className="mt-2 text-sm text-yellow-600 md:hidden">
                <p>For best scanning experience, use a desktop or tablet device.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                      Upload a Video
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Supported formats: MP4, MOV, AVI, MKV, WebM
                    </p>
                    
                    <div 
                      className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onClick={() => document.getElementById('video-upload')?.click()}
                    >
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <p className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                        Drag and drop a video file or click to browse
                      </p>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Max file size: 100MB
                      </p>
                      <Input 
                        id="video-upload"
                        type="file"
                        className="hidden"
                        accept="video/*" 
                        onChange={handleFileChange}
                      />
                    </div>
                    
                    {selectedVideo && (
                      <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700">Selected video:</p>
                        <p className="text-sm text-gray-600">
                          {selectedVideo.name} ({Math.round(selectedVideo.size / 1024 / 1024 * 10) / 10}MB)
                        </p>
                      </div>
                    )}
                    
                    {uploadProgress > 0 && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Uploading...</span>
                          <span>{uploadProgress}%</span>
                        </div>
                        <Progress value={uploadProgress} className="h-2" />
                      </div>
                    )}
                    
                    <Button 
                      className="w-full"
                      style={{ backgroundColor: '#ec4899' }}
                      disabled={!selectedVideo || scanMutation.isPending}
                      onClick={handleScanClick}
                    >
                      {scanMutation.isPending ? 'Scanning...' : 'Scan Video'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                    Video Preview
                  </h3>
                  
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden aspect-video flex items-center justify-center">
                    {previewUrl ? (
                      <video 
                        src={previewUrl} 
                        controls 
                        controlsList="nodownload" 
                        preload="metadata"
                        className="max-h-full max-w-full w-full h-auto"
                        playsInline
                      />
                    ) : (
                      <div className="text-center p-8">
                        <Video className="h-16 w-16 text-gray-400 mx-auto" />
                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                          No video selected
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {scanResult && renderScanStatus()}
                </CardContent>
              </Card>
            </div>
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