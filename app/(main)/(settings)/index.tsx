// app/(main)/settings.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  Image,
  ScrollView,
  Modal,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { icons } from "@/constants/icons";
import Forward_iconIcon from "../../../assets/forward_icon.svg";
import LogoutIcon from "../../../assets/logout.svg";
import Verified_userIcon from "../../../assets/verified_user.svg";
import { useRouter } from "expo-router";

const shadow = {
  shadowColor: "#000",
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const Settings = () => {
  const [logoutVisible, setLogoutVisible] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    setLogoutVisible(false);
    // ✅ Clear tokens/session here if needed
    router.replace("/(auth)/login"); // redirect back to login
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pb-40"
        showsVerticalScrollIndicator={false}
      >
        {/* Quick actions grid */}
        <View className="mt-3 justify-between mx-3">
          {/* Change Password */}
          
          <Pressable
            className="flex-1 h-44 rounded-lg bg-slate-100 p-4"
            style={shadow}
            onPress={() => router.push("/(main)/(settings)/change_password")}
          >
            <View className="h-10 w-10">
              <Verified_userIcon width={36} height={36} />
            </View>
            <Text className="mt-4 text-[15px] font-semibold text-neutral-700 text-left">
              Change Password
            </Text>
            <View className="mt-auto self-end">
              <Forward_iconIcon width={14} height={14} />
            </View>
          </Pressable>

          {/* Logout */}
          <Pressable
            className="flex-1 h-44 rounded-lg bg-slate-100 mt-10 p-4"
            style={shadow}
            onPress={() => setLogoutVisible(true)}
          >
            <View className="h-10 w-10">
             <LogoutIcon width={36} height={36} />
            </View>
            <Text className="mt-4 text-[15px] font-semibold text-neutral-700 text-left">
              Log Out
            </Text>
            <View className="mt-auto self-end">
              <Forward_iconIcon width={14} height={14} />
            </View>
          </Pressable>
        </View>
      </ScrollView>

      {/* 🔹 Logout Modal */}
      <Modal visible={logoutVisible} transparent animationType="fade">
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="w-10/12 bg-layoutBg rounded-lg p-6 items-center">
            <Text className="text-2xl font-bold mt-10 mb-6">Log Out</Text>
            <Text className="text-gray-700 font-medium text-center mb-8">
              Are you sure you want to log out?
            </Text>

            {/* Yes Proceed */}
            <TouchableOpacity
              className="bg-red-700 py-3 rounded-lg w-9/12 mb-6"
              onPress={handleLogout}
            >
              <Text className="text-white text-center font-bold">
                Yes, Proceed
              </Text>
            </TouchableOpacity>

            {/* Cancel */}
            <TouchableOpacity onPress={() => setLogoutVisible(false)}>
              <Text className="text-red-700 font-semibold mb-6">Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Settings;
