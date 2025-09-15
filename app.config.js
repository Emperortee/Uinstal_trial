export default {
  expo: {
    name: "uinsta_trial",
    slug: "uinsta_trial",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icons/app_logo.png",
    scheme: "uitrial",
    userInterfaceStyle: "automatic", // ✅ Fix warning
    newArchEnabled: true,
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/icons/app_logo.png",
        backgroundColor: "#ffffff",
      },
      edgeToEdgeEnabled: true,
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/icons/app_logo.png",
    },
    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          image: "./assets/icons/app_logo.png",
          imageWidth: 50,
          resizeMode: "contain",
          backgroundColor: "#ffffff",
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      APP_BASE_URL: process.env.APP_BASE_URL,
      KEY: process.env.KEY,
    },
  },
};
