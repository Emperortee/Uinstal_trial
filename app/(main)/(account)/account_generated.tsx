// app/(main)/(account)/account_generated.tsx
import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";

const accounts = [
  {
    name: "REMILEKUN",
    date: "01 Sep 2025",
    accountNumber: "4540736024",
    avatar: "https://via.placeholder.com/40/00FF00",
  },
  {
    name: "REMILEKUN",
    date: "01 Sep 2025",
    accountNumber: "7059322070",
    avatar: "https://via.placeholder.com/40/0000FF",
  },
  {
    name: "REMILEKUN",
    date: "01 Sep 2025",
    accountNumber: "5185919421",
    avatar: "https://via.placeholder.com/40/0000AA",
  },
  {
    name: "REMILEKUN",
    date: "01 Sep 2025",
    accountNumber: "6619940026",
    avatar: "https://via.placeholder.com/40/444444",
  },
  {
    name: "SAHEED OLAMIDIPUPO",
    date: "28 May 2025",
    accountNumber: "6102497074",
    avatar: "https://via.placeholder.com/40/AAAAAA",
  },
  {
    name: "JOSEPH OLUWAGBENGA",
    date: "23 May 2025",
    accountNumber: "0456273204",
    avatar: "https://via.placeholder.com/40/BBBBBB",
  },
  {
    name: "JOSEPH OLUWAGBENGA",
    date: "23 May 2025",
    accountNumber: "0811898183",
    avatar: "https://via.placeholder.com/40/CCCCCC",
  },
  {
    name: "OLUWASEUN ESTHER",
    date: "",
    accountNumber: "",
    avatar: "https://via.placeholder.com/40/DDDDDD",
  },
];

export default function AccountGenerated() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Title + Search */}
      <View className="px-6 pt-3">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-[16px] font-semibold text-neutral-800">
            Accounts Generated
          </Text>
          <View className="p-2 bg-slate-100 rounded-md">
            <Ionicons name="search" size={16} color="gray" />
          </View>
        </View>
      </View>

      {/* Scrollable List */}
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {accounts.map((item, index) => (
          <View
            key={index}
            className="flex-row items-center py-3 border-b border-gray-200 bg-gray-100 rounded-lg mb-3 px-3"
          >
            {/* Avatar */}
            <Image
              source={{ uri: item.avatar }}
              className="w-12 h-12 rounded-full mr-4"
            />

            {/* Name & Date */}
            <View className="flex-1">
              <Text className="text-sm font-semibold text-neutral-800">
                {item.name}
              </Text>
              <Text className="text-xs text-gray-500">{item.date}</Text>
            </View>

            {/* Status & Account Number */}
            <View className="items-end">
              <Text className="text-[12px] text-green-600 bg-green-50 px-2 py-1 rounded-full mb-1">
                Account Generated
              </Text>
              <Text className="text-sm font-semibold text-neutral-700">
                {item.accountNumber}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
