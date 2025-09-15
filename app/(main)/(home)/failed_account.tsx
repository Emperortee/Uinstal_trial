// app/(main)/(home)/failed_account.tsx
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function FailedAccount() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-3 mr-2">
        {/* Section title + search */}
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-[16px] font-semibold text-neutral-800">
            Failed Accounts
          </Text>
          {/* <View className="p-2 bg-slate-100 rounded-md">
            <Ionicons name="search" size={14} color="gray" />
           </View> */}
        </View>

        {/* Card for No Data Found */}
        <View className="bg-slate-50 rounded-lg border border-gray-200 h-64 items-center justify-center shadow">
          <Text className="text-gray-500 font-medium">No Data Found</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
