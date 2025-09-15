// app/(auth)/change-password.tsx
import EastIcon from "../../../assets/east.svg";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";

const ACTIVE = "#D70900"; // match (main) theme red

export default function ChangePasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  return (
    <View className="flex-1 bg-white px-9 py-14">
      {/* 🔹 Light status bar with red background */}
      <StatusBar style="light" backgroundColor={ACTIVE} />

      {/* UBA Logo */}
      <View className="items-end mb-2">
        <Image
          // source={icons.welcome}
          style={{ width: 80, height: 40 }}
          resizeMode="contain"
        />
      </View>

      {/* Back Arrow */}
      <View className="mb-6 mr-auto">
        <TouchableOpacity onPress={() => router.back()}>
          <View className="mt-auto self-end">
              <EastIcon width={24} height={24} />
            </View>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <View className="mt-10">
        <Text className="text-3xl font-semibold text-black font-montserrat mb-1">
          Change Password
        </Text>
        <Text className="text-gray-700 text-sm font-medium font-montserrat mb-10">
          Please enter your email below
        </Text>

        {/* Email Input */}
        <Text className="text-black font-medium font-montserrat mt-3 mb-3">
          Email Address
        </Text>
        <TextInput
          placeholder="Enter Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          className="border border-gray-300 text-gray-300 font-light rounded-md px-4 py-3 mb-8"
        />

        {/* Reset Button */}
        <TouchableOpacity className="bg-red-700 rounded-md py-4">
          <Text className="text-white text-center text-base font-semibold">
            Reset password
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
