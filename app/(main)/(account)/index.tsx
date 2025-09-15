import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";

const shadow = {
  shadowColor: "#000",
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const CreateAccount = () => {

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pb-40"
        showsVerticalScrollIndicator={false}
      >
        {/* Stats card */}
        <Link href="/(main)/(account)/account_generated" asChild>
        <Pressable  className="mt-3 rounded-lg bg-slate-100 mx-3 p-4 mb-5" style={shadow}>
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

            <View className="h-32 w-32 items-center justify-center rounded-full bg-[#17EBA7]">
              <View className="h-10 w-10 rounded-full bg-slate-100" />
            </View>
          </View>
        </Pressable >
        </Link>
        {/* Create New Account */}
        <View
          className="mt-6 rounded-lg bg-slate-100 mx-3 border border-neutral-200 mb-6 p-5"
          style={shadow}
        >
          <Text className="text-[14px] font-medium text-left text-gray-400 mb-8">
            Create New Account
          </Text>

          <Link href="/(main)/(account)/retail" asChild>
            <Pressable className="w-full rounded-lg bg-red-700 py-3 mb-8">
              <Text className="text-center text-white font-semibold">
                Retail Account
              </Text>
            </Pressable>
          </Link>
        </View>

        {/* More cards */}
        <View className="mt-5 flex-row justify-between mx-3">
          
          {/* Accounts In Queue */}
<Link href="/(main)/(account)/account_in_queue" asChild>
  <Pressable className="w-[48%] h-64 rounded-lg bg-slate-100 p-4" style={shadow}>
    <View className="flex-1 items-center justify-between">
      <Text className="text-[14px] font-semibold mt-3 text-neutral-700 text-center">
        Accounts In Queue
      </Text>
      <View className="flex-row items-center">
        <Text className="text-[36px] font-bold text-blue-500">0</Text>
        <Ionicons name="arrow-down" size={20} color="#3B82F6" style={{ marginLeft: 4 }} />
      </View>
      <Text className="text-[14px] text-gray-700 font-medium text-center">
        Accounts pending
      </Text>
    </View>
  </Pressable>
</Link>


          {/* Failed Accounts */}
          <Link href="/(main)/(account)/failed_accounts" asChild>
          <Pressable className="w-[48%] h-64 rounded-lg bg-slate-100 p-4" style={shadow}>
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
              <Text className="text-[14px] text-gray-700 font-medium text-center">
                Accounts failed
              </Text>
            </View>
          </Pressable>
          </Link>
        
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreateAccount;
