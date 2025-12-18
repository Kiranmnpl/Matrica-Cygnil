import * as React from "react";

const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

export type DeviceType = 'mobile' | 'tablet' | 'desktop';
export type PlatformType = 'ios' | 'android' | 'windows' | 'macos' | 'ipados' | 'unknown';

export function useMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(
    undefined,
  );

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}

export function useDeviceInfo() {
  const [deviceInfo, setDeviceInfo] = React.useState<{
    deviceType: DeviceType;
    platform: PlatformType;
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
  }>({
    deviceType: 'desktop',
    platform: 'unknown',
    isMobile: false,
    isTablet: false,
    isDesktop: true,
  });

  React.useEffect(() => {
    // Function to detect device type based on screen size
    const detectDeviceType = (): DeviceType => {
      const width = window.innerWidth;
      if (width < MOBILE_BREAKPOINT) return 'mobile';
      if (width < TABLET_BREAKPOINT) return 'tablet';
      return 'desktop';
    };

    // Function to detect platform based on user agent
    const detectPlatform = (): PlatformType => {
      const userAgent = navigator.userAgent.toLowerCase();
      
      if (/iphone|ipod/.test(userAgent)) return 'ios';
      if (/ipad/.test(userAgent) || (navigator.maxTouchPoints && navigator.maxTouchPoints > 2 && /macintosh/.test(userAgent))) return 'ipados';
      if (/android/.test(userAgent)) return 'android';
      if (/win/.test(userAgent)) return 'windows';
      if (/mac/.test(userAgent)) return 'macos';
      
      return 'unknown';
    };

    // Update device info
    const updateDeviceInfo = () => {
      const deviceType = detectDeviceType();
      const platform = detectPlatform();
      
      setDeviceInfo({
        deviceType,
        platform,
        isMobile: deviceType === 'mobile',
        isTablet: deviceType === 'tablet',
        isDesktop: deviceType === 'desktop',
      });
    };

    // Initial detection
    updateDeviceInfo();

    // Listen for resize events
    window.addEventListener('resize', updateDeviceInfo);

    // Cleanup
    return () => {
      window.removeEventListener('resize', updateDeviceInfo);
    };
  }, []);

  return deviceInfo;
}
