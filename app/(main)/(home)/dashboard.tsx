// app/(main)/(home)/dashboard.tsx
import React from "react";
import { useRouter, Link } from "expo-router";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import BlockIcon from "../../../assets/block.svg";
import CardIcon from "../../../assets/card.svg";
import Forward_iconIcon from "../../../assets/forward_icon.svg";

const shadow = {
  shadowColor: "#000",
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

export default function Dashboard() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pb-40" // padding so content scrolls under tab bar
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <Text className="mt-3 text-[18px] font-semibold text-neutral-700 left-2">
          Welcome, Taiwo <Text>👋</Text>
        </Text>

        {/* Create Account button */}
        <View className="mt-4 flex-row justify-end right-3">
          <Link href="/(main)/(account)" asChild>
            <Pressable
              className="flex-row items-center gap-2 rounded-lg bg-slate-100 px-4 py-2"
              style={shadow}
            >
              <View className="items-center justify-center rounded-full mt-1 mb-1 bg-[#D70900] p-1.5">
                <Ionicons name="add" size={16} color="#fff" />
              </View>
              <Text className="text-[13px] font-semibold text-neutral-700">
                Create Account
              </Text>
            </Pressable>
          </Link>
        </View>

        {/* Quick actions grid */}
        <View className="mt-5 flex-row justify-between mx-3">
          {/* Card Request */}
          <Pressable
            className="w-[48%] h-44 rounded-lg bg-slate-100 p-4"
            style={shadow}
            onPress={() => router.push("/(main)/(home)/card_request")}
           >
            <View className="h-10 w-10 items-center justify-center">
              <CardIcon width={24} height={24} />
            </View>
            <Text className="mt-4 text-[15px] font-semibold text-neutral-700 text-center">
              Card Request
            </Text>
            <View className="mt-auto self-end">
              <Forward_iconIcon width={14} height={14} />
            </View>
          </Pressable>

          {/* Block Channel */}
          <Pressable
            className="w-[48%] h-44 rounded-lg bg-slate-100 p-4"
            style={shadow}
            onPress={() => router.push("/(main)/(home)/block_channel")}
          >
            <View className="h-10 w-10 items-center justify-center">
              <BlockIcon width={24} height={24} />
            </View>
            <Text className="mt-4 text-[15px] font-semibold text-neutral-700 text-center">
              Block Channel
            </Text>
            <View className="mt-auto self-end">
              <Forward_iconIcon width={14} height={14} />
            </View>
          </Pressable>
        </View>

        {/* Stats card */}
        <Pressable onPress={() => router.push("/(main)/(home)/account_generated")}>
        <View
          className="mt-10 rounded-lg bg-slate-100 mx-3 p-4 mb-5"
          style={shadow}
        >
          <Text className="text-[14px] font-medium text-gray-400 mt-5 -mb-2">
            You&apos;ve opened
          </Text>

          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-[36px] font-extrabold text-emerald-500">
                14
              </Text>
              <Text className="mt-2 text-[14px] font-medium text-gray-700">
                Accounts so far.
              </Text>
            </View>

            {/* Thicker Donut */}
            <View className="h-32 w-32 items-center justify-center rounded-full bg-[#17EBA7]">
              <View className="h-10 w-10 rounded-full bg-slate-100" />
            </View>
          </View>
        </View>
        </Pressable>

        {/* More cards */}
        <View className="mt-5 flex-row justify-between mx-3">
          {/* Accounts In Queue */}
          <Pressable
            className="w-[48%] h-64 rounded-lg bg-slate-100 p-4"
            style={shadow}
            onPress={() => router.push("/(main)/(home)/account_in_queue")}
          >
            <View className="flex-1 items-center justify-between">
              <Text className="text-[14px] font-semibold mt-3 text-neutral-700 text-center">
                Accounts In Queue
              </Text>
              <View className="flex-row items-center">
                <Text className="text-[36px] font-bold text-blue-500">0</Text>
                <Ionicons
                  name="arrow-down"
                  size={20}
                  color="#3B82F6"
                  style={{ marginLeft: 4 }}
                />
              </View>
              <Text className="text-[14px] text-gray-700 font-medium text-center">
                Accounts pending
              </Text>
            </View>
          </Pressable>

          {/* Failed Accounts */}
          <Pressable
            className="w-[48%] h-64 rounded-lg bg-slate-100 p-4"
            style={shadow}
            onPress={() => router.push("/(main)/(home)/failed_account")}
          >
            <View className="flex-1 items-center justify-between">
              <Text className="text-[14px] font-semibold mt-3 text-neutral-700 text-center">
                Failed Accounts
              </Text>
              <View className="flex-row items-center">
                <Text className="text-[36px] font-bold text-red-500">0</Text>
                <Ionicons
                  name="arrow-up"
                  size={20}
                  color="#EF4444"
                  style={{ marginLeft: 4 }}
                />
              </View>
              <Text className="text-[13px] text-neutral-500 text-center">
                {/* Accounts failed */}
              </Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
