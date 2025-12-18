import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Shield, FileText, Link as LinkIcon, Image, Video, Volume2 } from "lucide-react";
import { Link } from "wouter";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="container mx-auto py-8">
      <div className="space-y-4 mb-10">
        <h1 className="text-4xl font-bold">Welcome to Cygnil</h1>
        <p className="text-xl text-muted-foreground">
          Your comprehensive cybersecurity protection platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {/* URL Scan */}
        <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 p-3 rounded-full mr-4">
              <LinkIcon className="h-6 w-6 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold">URL Scan</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Scan URLs to detect phishing, malware, and other threats before visiting them.
          </p>
          <Button asChild>
            <Link href="/url-scan-page">Scan URL</Link>
          </Button>
        </div>

        {/* File Scan */}
        <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center mb-4">
            <div className="bg-green-100 p-3 rounded-full mr-4">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold">File Scan</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Analyze files for malware, viruses, and hidden threats with advanced detection.
          </p>
          <Button asChild>
            <Link href="/file-scan-page">Scan File</Link>
          </Button>
        </div>

        {/* Image Scan */}
        <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center mb-4">
            <div className="bg-purple-100 p-3 rounded-full mr-4">
              <Image className="h-6 w-6 text-purple-600" />
            </div>
            <h2 className="text-xl font-semibold">Image Scan</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Detect steganography and hidden malicious content in image files.
          </p>
          <Button asChild>
            <Link href="/image-scan-page">Scan Image</Link>
          </Button>
        </div>

        {/* Audio Scan */}
        <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center mb-4">
            <div className="bg-yellow-100 p-3 rounded-full mr-4">
              <Volume2 className="h-6 w-6 text-yellow-600" />
            </div>
            <h2 className="text-xl font-semibold">Audio Scan</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Analyze audio files for hidden messages and steganographic content.
          </p>
          <Button asChild>
            <Link href="/audio-scan-page">Scan Audio</Link>
          </Button>
        </div>

        {/* Video Scan */}
        <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center mb-4">
            <div className="bg-red-100 p-3 rounded-full mr-4">
              <Video className="h-6 w-6 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold">Video Scan</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Detect hidden threats and steganography in video content.
          </p>
          <Button asChild>
            <Link href="/video-scan-page">Scan Video</Link>
          </Button>
        </div>

        {/* Account */}
        <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center mb-4">
            <div className="bg-indigo-100 p-3 rounded-full mr-4">
              <Shield className="h-6 w-6 text-indigo-600" />
            </div>
            <h2 className="text-xl font-semibold">My Account</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Manage your subscription, view scan history, and adjust settings.
          </p>
          <Button asChild>
            <Link href="/account">My Account</Link>
          </Button>
        </div>
      </div>

      <div className="bg-muted rounded-lg p-6 mb-6">
        <h3 className="text-lg font-medium mb-2">Your Protection Status</h3>
        <div className="flex items-center text-green-600 mb-6">
          <Shield className="h-5 w-5 mr-2" />
          <span className="font-medium">All systems active and protecting your devices</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-background rounded p-4">
            <p className="font-medium text-blue-600 mb-1">Subscription</p>
            <p>{user?.subscriptionTier || 'Free'} Tier</p>
          </div>
          <div className="bg-background rounded p-4">
            <p className="font-medium text-blue-600 mb-1">Scans Available</p>
            <p>{user?.subscriptionTier === 'premium' ? 'Unlimited' : `${(user?.scansLimit && user?.scansUsed) ? (user.scansLimit - user.scansUsed) : 3} remaining`}</p>
          </div>
          <div className="bg-background rounded p-4">
            <p className="font-medium text-blue-600 mb-1">Last Login</p>
            <p>Today</p>
          </div>
        </div>
      </div>
    </div>
  );
}