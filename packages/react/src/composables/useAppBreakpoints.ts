import { useEffect, useState } from "react";

export const APP_BREAKPOINTS = {
  mobile: 768,
  desktop: 1024,
} as const;

export type BreakpointKey = keyof typeof APP_BREAKPOINTS;

export interface AppBreakpoints {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  activeBreakpoint: "mobile" | "tablet" | "desktop";
  greaterOrEqual: (bp: number | BreakpointKey) => boolean;
  smallerOrEqual: (bp: number | BreakpointKey) => boolean;
}

export function useAppBreakpoints(): AppBreakpoints {
  const getWidth = () => (typeof window !== "undefined" ? window.innerWidth : 1024);

  const [width, setWidth] = useState<number>(getWidth);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = width < APP_BREAKPOINTS.mobile;
  const isDesktop = width >= APP_BREAKPOINTS.desktop;
  const isTablet = !isMobile && !isDesktop;

  const activeBreakpoint: "mobile" | "tablet" | "desktop" = isMobile
    ? "mobile"
    : isDesktop
      ? "desktop"
      : "tablet";

  const resolveBp = (bp: number | BreakpointKey): number => {
    if (typeof bp === "number") return bp;
    return APP_BREAKPOINTS[bp];
  };

  const greaterOrEqual = (bp: number | BreakpointKey) => width >= resolveBp(bp);
  const smallerOrEqual = (bp: number | BreakpointKey) => width <= resolveBp(bp);

  return {
    isMobile,
    isTablet,
    isDesktop,
    activeBreakpoint,
    greaterOrEqual,
    smallerOrEqual,
  };
}
