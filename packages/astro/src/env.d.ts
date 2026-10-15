/// <reference types="astro/client" />

declare module "*.astro" {
  export type AstroComponentFactory = (props: Record<string, unknown>) => unknown;
  const Component: AstroComponentFactory;
  export default Component;
}
