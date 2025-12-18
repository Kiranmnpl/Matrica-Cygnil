import React from 'react';
import { useDeviceInfo, DeviceType, PlatformType } from "@/hooks/use-mobile";

interface PlatformAdapterProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * PlatformAdapter component adds platform-specific CSS classes 
 * to enable responsive design across all supported platforms:
 * - iOS, Android, Windows, macOS, iPadOS
 * - Mobile, tablet, and desktop form factors
 */
export function PlatformAdapter({ children, className = "" }: PlatformAdapterProps) {
  const { deviceType, platform, isMobile, isTablet, isDesktop } = useDeviceInfo();
  
  // Generate platform-specific class names
  const platformClasses = [
    `platform-${platform}`,
    `device-${deviceType}`,
    isMobile ? 'is-mobile' : '',
    isTablet ? 'is-tablet' : '',
    isDesktop ? 'is-desktop' : '',
    className
  ].filter(Boolean).join(' ');
  
  return (
    <div className={platformClasses}>
      {children}
    </div>
  );
}

/**
 * PlatformSpecific component conditionally renders content
 * based on the current platform and device type
 */
export function PlatformSpecific({ 
  children,
  platforms = [],
  deviceTypes = []
}: { 
  children: React.ReactNode;
  platforms?: PlatformType[];
  deviceTypes?: DeviceType[];
}) {
  const { deviceType, platform } = useDeviceInfo();
  
  const shouldRender = (
    (platforms.length === 0 || platforms.includes(platform)) &&
    (deviceTypes.length === 0 || deviceTypes.includes(deviceType))
  );
  
  return shouldRender ? <>{children}</> : null;
}

/**
 * MobileOnly component only renders on mobile devices
 */
export function MobileOnly({ children }: { children: React.ReactNode }) {
  return <PlatformSpecific deviceTypes={['mobile']}>{children}</PlatformSpecific>;
}

/**
 * TabletOnly component only renders on tablet devices
 */
export function TabletOnly({ children }: { children: React.ReactNode }) {
  return <PlatformSpecific deviceTypes={['tablet']}>{children}</PlatformSpecific>;
}

/**
 * DesktopOnly component only renders on desktop devices
 */
export function DesktopOnly({ children }: { children: React.ReactNode }) {
  return <PlatformSpecific deviceTypes={['desktop']}>{children}</PlatformSpecific>;
}

/**
 * TouchOnly component only renders on touch devices (mobile & tablet)
 */
export function TouchOnly({ children }: { children: React.ReactNode }) {
  return <PlatformSpecific deviceTypes={['mobile', 'tablet']}>{children}</PlatformSpecific>;
}

/**
 * AppleOnly component only renders on Apple platforms (iOS, iPadOS, macOS)
 */
export function AppleOnly({ children }: { children: React.ReactNode }) {
  return <PlatformSpecific platforms={['ios', 'ipados', 'macos']}>{children}</PlatformSpecific>;
}

/**
 * AndroidOnly component only renders on Android devices
 */
export function AndroidOnly({ children }: { children: React.ReactNode }) {
  return <PlatformSpecific platforms={['android']}>{children}</PlatformSpecific>;
}

/**
 * WindowsOnly component only renders on Windows devices
 */
export function WindowsOnly({ children }: { children: React.ReactNode }) {
  return <PlatformSpecific platforms={['windows']}>{children}</PlatformSpecific>;
}

/**
 * Helper to get platform-specific display text
 */
export function getPlatformSpecificText({
  ios,
  android,
  windows,
  macos,
  ipados,
  fallback
}: {
  ios?: string;
  android?: string;
  windows?: string;
  macos?: string;
  ipados?: string;
  fallback: string;
}): string {
  const { platform } = useDeviceInfo();
  
  switch (platform) {
    case 'ios': return ios || fallback;
    case 'android': return android || fallback;
    case 'windows': return windows || fallback;
    case 'macos': return macos || fallback;
    case 'ipados': return ipados || fallback;
    default: return fallback;
  }
}