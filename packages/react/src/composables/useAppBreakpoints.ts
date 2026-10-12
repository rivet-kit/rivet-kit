import { useEffect, useState } from "react";

export const APP_BREAKPOINTS = {
  mobile: 768,
  desktop: 1024,
} as const;

export interface AppBreakpoints {
  isMobile: boolean;
  isDesktop: boolean;
}

export function useAppBreakpoints(): AppBreakpoints {
  const [breakpoints, setBreakpoints] = useState<AppBreakpoints>(() => {
    if (typeof window === "undefined") {
      return { isMobile: false, isDesktop: true };
    }
    return {
      isMobile: window.innerWidth < APP_BREAKPOINTS.mobile,
      isDesktop: window.innerWidth >= APP_BREAKPOINTS.desktop,
    };
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => {
      setBreakpoints({
        isMobile: window.innerWidth < APP_BREAKPOINTS.mobile,
        isDesktop: window.innerWidth >= APP_BREAKPOINTS.desktop,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return breakpoints;
}
