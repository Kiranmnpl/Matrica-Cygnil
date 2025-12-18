import { Bell, Menu, UserCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  title?: string;
}

export function Header({ title }: HeaderProps) {
  const { user, logoutMutation } = useAuth();
  const [location, navigate] = useLocation();

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    navigate("/auth");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-background/95 backdrop-blur border-b">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <div className="flex items-center mb-8 mt-4">
                <Logo withText className="h-8 w-auto" />
              </div>
              <nav className="flex flex-col gap-4">
                <Link href="/dashboard" className="text-sm font-medium transition-colors hover:text-primary">
                  Home
                </Link>
                <Link href="/url-scan-page" className="text-sm font-medium transition-colors hover:text-primary">
                  URL Scan
                </Link>
                <Link href="/file-scan-page" className="text-sm font-medium transition-colors hover:text-primary">
                  File Scan
                </Link>
                <Link href="/image-scan-page" className="text-sm font-medium transition-colors hover:text-primary">
                  Image Scan
                </Link>
                <Link href="/audio-scan-page" className="text-sm font-medium transition-colors hover:text-primary">
                  Audio Scan
                </Link>
                <Link href="/video-scan-page" className="text-sm font-medium transition-colors hover:text-primary">
                  Video Scan
                </Link>
                <Link href="/history-page" className="text-sm font-medium transition-colors hover:text-primary">
                  History
                </Link>
                <Link href="/account" className="text-sm font-medium transition-colors hover:text-primary">
                  Account
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
            <Logo withText className="h-8 w-auto" />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative" asChild>
            <Link href="/notifications">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notifications</span>
              {/* Notification indicator */}
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-600"></span>
            </Link>
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <UserCircle className="h-5 w-5" />
                  <span className="sr-only">User menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/account" className="flex w-full">
                    Account
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="default" size="sm" asChild>
              <Link href="/auth">
                Login
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}