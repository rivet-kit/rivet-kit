import { getViteConfig } from "astro/config";

export default getViteConfig(
  {
    test: {
      environment: "node",
      globals: true,
      include: ["src/__tests__/**/*.{test,spec}.{ts,js}"],
    },
  },
  {
    logLevel: "error",
  },
);
