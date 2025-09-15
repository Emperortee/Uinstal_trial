// app/(main)/(home)/block-channel.tsx
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TextInput } from "react-native";

export default function BlockChannel() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-3 mr-2">
        {/* Card-like wrapper (same style as dashboard cards) */}
        <View className="bg-layoutBg rounded-lg p-6">
          <Text className="text-[16px] font-semibold text-neutral-800 mb-3">
            Account Number
          </Text>

          <View className="bg-slate-100 rounded-lg border border-gray-200">
            <TextInput
              placeholder="Enter Account Number"
              keyboardType="number-pad"
              className="p-3 text-[14px] text-neutral-800"
              placeholderTextColor="#000000"
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
