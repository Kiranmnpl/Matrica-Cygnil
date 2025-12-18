import { Link, useRoute } from "wouter";
import {
  Home, FileText, Image, Link as LinkIcon,
  History, Settings, Volume2, Video,
  Shield, HelpCircle, BarChart2, Languages
} from "lucide-react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    title: "Home",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Security Posture",
    href: "/security-posture",
    icon: BarChart2,
  },
  {
    title: "Risk Translator",
    href: "/security-risk-translator",
    icon: Languages,
  },
  {
    title: "URL Scan",
    href: "/url-scan-page",
    icon: LinkIcon,
  },
  {
    title: "File Scan",
    href: "/file-scan-page",
    icon: FileText,
  },
  {
    title: "Image Scan",
    href: "/image-scan-page",
    icon: Image,
  },
  {
    title: "Audio Scan",
    href: "/audio-scan-page",
    icon: Volume2,
  },
  {
    title: "Video Scan",
    href: "/video-scan-page",
    icon: Video,
  },
  {
    title: "History",
    href: "/history-page",
    icon: History,
  },
  {
    title: "Account",
    href: "/account",
    icon: Settings,
  },
];

export function Sidebar() {
  return (
    <div className="pb-12 h-screen border-r">
      <div className="p-6 border-b border-border/40">
        <Link href="/">
          <a className="flex items-center gap-3">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
              Cygnil
            </span>
          </a>
        </Link>
      </div>
      <div className="px-3 py-2">
        <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
          Navigation
        </h2>
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.href}
              title={item.title}
              href={item.href}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
      <div className="px-3 py-2 mt-auto">
        <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
          Support
        </h2>
        <div className="space-y-1">
          <NavItem
            title="Help & Support"
            href="/help"
            icon={HelpCircle}
          />
          <NavItem
            title="About Cygnil"
            href="/about"
            icon={Shield}
          />
        </div>
      </div>
    </div>
  );
}

function NavItem({
  title,
  href,
  icon: Icon
}: {
  title: string;
  href: string;
  icon: React.ElementType
}) {
  const [isActive] = useRoute(href);

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:text-primary",
        isActive ?
          "bg-muted font-medium text-primary" :
          "text-muted-foreground"
      )}
    >
      <Icon className="h-4 w-4" />
      <span>{title}</span>
    </Link>
  );
}