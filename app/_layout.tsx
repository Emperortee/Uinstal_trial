import { Stack } from "expo-router";
import React from "react";
import { AuthProvider } from "../hooks/useAuth"; // make sure path is correct
import "./global.css";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerTitleAlign: "center",
          headerShown: false,
        }}
      />
    </AuthProvider>
  );
}
