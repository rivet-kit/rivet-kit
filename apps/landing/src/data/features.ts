import { registerIcons } from "@rivet-kit/core";

/** Pictogrammers Material Design rocket launch SVG path. */
export const mdiRocketLaunch =
  "M2.81,14.12L5.64,11.29L8.12,13.77L5.29,16.6L2.81,14.12M21.19,2.81C16.95,2.81 12.71,5.64 10.59,8.46L11.29,9.17C12.71,7.76 15.54,5.64 19.07,4.93C18.36,8.46 16.24,11.29 14.83,12.71L15.54,13.41C18.36,11.29 21.19,7.05 21.19,2.81M14.83,9.88L9.88,14.83L6.34,11.29L11.29,6.34L14.83,9.88M12.71,15.54L11.29,16.95C8.46,14.83 5.64,10.59 5.64,6.34C9.88,6.34 14.12,9.17 16.24,11.29L15.54,12L12.71,15.54M9.88,17.66L7.4,20.14L4.57,17.31L7.05,14.83L9.88,17.66Z";

/** Pictogrammers Material Design account SVG path. */
export const mdiAccount =
  "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";

/** Pictogrammers Material Design lightning bolt SVG path. */
export const mdiLightningBolt = "M11 15H6L13 1V9H18L11 23V15Z";

/** Pictogrammers Material Design database SVG path. */
export const mdiDatabase =
  "M12,3C7.58,3 4,4.79 4,7C4,9.21 7.58,11 12,11C16.42,11 20,9.21 20,7C20,4.79 16.42,3 12,3M4,9V12C4,14.21 7.58,16 12,16C16.42,16 20,14.21 20,12V9C20,11.21 16.42,13 12,13C7.58,13 4,11.21 4,9M4,14V17C4,19.21 7.58,21 12,21C16.42,21 20,19.21 20,17V14C20,16.21 16.42,18 12,18C7.58,18 4,16.21 4,14Z";

/**
 * Registers external Pictogrammers MDI icon paths with the global `@rivet-kit/core` icon registry.
 */
export function registerExternalIcons() {
  registerIcons({
    "mdi:rocket": mdiRocketLaunch,
    "mdi:account": mdiAccount,
    "mdi:lightning": mdiLightningBolt,
    "mdi:database": mdiDatabase,
  });
}
