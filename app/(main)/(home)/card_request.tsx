// app/(main)/(home)/cards.tsx
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Pressable } from "react-native";
import Add_boxIcon from "../../../assets/add_box.svg";
import LoopIcon from "../../../assets/loop.svg";

export default function Cards() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row justify-center items-center my-auto">
        {/* New Card */}
        <Pressable className="items-center">
          <View className="w-20 h-20 rounded-full mr-6 bg-slate-50 border border-gray-200 flex items-center justify-center mb-2">
            <Add_boxIcon width={24} height={24} />
          </View>
          <Text className="text-[14px] -ml-6 font-medium text-neutral-800">New Card</Text>
        </Pressable>

        {/* Re-Issuance */}
        <Pressable className="items-center">
          <View className="w-20 h-20 rounded-full ml-6 bg-slate-50 border border-gray-200 flex items-center justify-center mb-2">
            <LoopIcon width={24} height={24} />
          </View>
          <Text className="text-[14px] ml-6 font-medium text-neutral-800">Re-Issuance</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
