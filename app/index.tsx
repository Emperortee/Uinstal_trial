// app/index.tsx
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { Link, useRouter } from "expo-router";
import React from "react";
import { Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={images.splash}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View className="flex-1 justify-end px-6 py-10 mb-20">
        {/* Logo */}
        <View className="mb-3">
          <Image
            source={icons.app_logo}
            style={{ width: 40, height: 40 }}
            resizeMode="contain"
          />
        </View>

        {/* Title */}
        <Text className="text-white text-4xl font-extrabold leading-snug">
          Welcome
        </Text>
        <Text className="text-white text-4xl font-extrabold mb-2 leading-snug">
          to UINSTA 2.0
        </Text>

        {/* Subtitle */}
        <Text className="text-white font-bold font-sofiapro text-base mb-6">
          Welcome to UINSTA 2.0
        </Text>

        {/* Login Button */}
        <Link href="/(auth)/login" asChild>
          <TouchableOpacity className="bg-appColor rounded-md py-3">
            <Text className="text-white text-center text-base font-semibold">
              Login
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </ImageBackground>
  );
}
