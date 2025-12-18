import { Switch, Route } from "wouter";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home-page";
import AuthPage from "@/pages/auth-page";
import UrlScanPage from "@/pages/url-scan-page";
import FileScanPage from "@/pages/file-scan-page";
import ImageScanPage from "@/pages/image-scan-page";
import AudioScanPage from "@/pages/audio-scan-page";
import VideoScanPage from "@/pages/video-scan-page";
import HistoryPage from "@/pages/history-page";
import DownloadPage from "@/pages/download-page";
import LandingPage from "@/pages/landing-page";
import AdminDashboard from "@/pages/admin-dashboard";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import AccountPage from "@/pages/account";
import NotificationsPage from "@/pages/notifications";
import SettingsPage from "@/pages/settings";
import VoucherPage from "@/pages/voucher-page";
import SecurityPosturePage from "@/pages/security-posture-page";
import SecurityRiskTranslatorPage from "@/pages/security-risk-translator-page";
import { ProtectedRoute } from "./lib/protected-route";
import { ThemeProvider } from "./lib/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

function Router() {
  return (
    <Switch>
      <Route path="/auth" component={AuthPage} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/download" component={DownloadPage} />
      <Route path="/" component={LandingPage} />

      {/* Protected routes with AppLayout */}
      <Route path="/dashboard">
        <ProtectedRoute path="/dashboard" component={() => (
          <AppLayout>
            <HomePage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/url-scan">
        <ProtectedRoute path="/url-scan" component={() => (
          <AppLayout>
            <UrlScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/url-scan-page">
        <ProtectedRoute path="/url-scan-page" component={() => (
          <AppLayout>
            <UrlScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/file-scan">
        <ProtectedRoute path="/file-scan" component={() => (
          <AppLayout>
            <FileScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/file-scan-page">
        <ProtectedRoute path="/file-scan-page" component={() => (
          <AppLayout>
            <FileScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/image-scan">
        <ProtectedRoute path="/image-scan" component={() => (
          <AppLayout>
            <ImageScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/image-scan-page">
        <ProtectedRoute path="/image-scan-page" component={() => (
          <AppLayout>
            <ImageScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/audio-scan">
        <ProtectedRoute path="/audio-scan" component={() => (
          <AppLayout>
            <AudioScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/audio-scan-page">
        <ProtectedRoute path="/audio-scan-page" component={() => (
          <AppLayout>
            <AudioScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/video-scan">
        <ProtectedRoute path="/video-scan" component={() => (
          <AppLayout>
            <VideoScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/video-scan-page">
        <ProtectedRoute path="/video-scan-page" component={() => (
          <AppLayout>
            <VideoScanPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/history">
        <ProtectedRoute path="/history" component={() => (
          <AppLayout>
            <HistoryPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/history-page">
        <ProtectedRoute path="/history-page" component={() => (
          <AppLayout>
            <HistoryPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/admin">
        <ProtectedRoute path="/admin" component={() => (
          <AppLayout>
            <AdminDashboard />
          </AppLayout>
        )} requireAdmin={true} />
      </Route>
      <Route path="/account">
        <ProtectedRoute path="/account" component={() => (
          <AppLayout>
            <AccountPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/notifications">
        <ProtectedRoute path="/notifications" component={() => (
          <AppLayout>
            <NotificationsPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/settings">
        <ProtectedRoute path="/settings" component={() => (
          <AppLayout>
            <SettingsPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/voucher">
        <ProtectedRoute path="/voucher" component={() => (
          <AppLayout>
            <VoucherPage />
          </AppLayout>
        )} />
      </Route>
      <Route path="/voucher-page">
        <ProtectedRoute path="/voucher-page" component={() => (
          <AppLayout>
            <VoucherPage />
          </AppLayout>
        )} />
      </Route>

      <Route path="/security-posture">
        <ProtectedRoute path="/security-posture" component={() => (
          <AppLayout>
            <SecurityPosturePage />
          </AppLayout>
        )} />
      </Route>

      <Route path="/security-risk-translator">
        <ProtectedRoute path="/security-risk-translator" component={() => (
          <AppLayout>
            <SecurityRiskTranslatorPage />
          </AppLayout>
        )} />
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <div className="hidden md:block w-64">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-4">{children}</main>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider defaultTheme="light">
          <Router />
          <Toaster />
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
