import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "org.noori.researchcentre",
  appName: "Noori",
  webDir: "www",
  backgroundColor: "#071c16",
  android: {
    backgroundColor: "#071c16",
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1400,
      backgroundColor: "#071c16",
      showSpinner: false,
    },
  },
};

export default config;
