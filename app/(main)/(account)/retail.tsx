// app/(main)/(create-account)/retail_account.tsx
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function RetailAccount() {
  const [form, setForm] = useState({
    bvn: "",
    phone: "",
    dob: "",
    title: "",
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "",
    otherNumber: "",
    email: "",
    address: "",
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <SafeAreaView className="flex-1 px-3 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="px-6 pb-16"
        showsVerticalScrollIndicator={false}
    
        >
          {/* Header Title */}
          <Text className="text-lg font-semibold text-neutral-800 mt-2 mb-3">
            Retail Account Opening Form
          </Text>

          {/* Card background wrapper */}
          <View className="bg-gray-100 rounded-xl p-4 shadow-sm border border-gray-200 mb-6">
            {/* BVN */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-neutral-700 mb-1">
                BVN <Text className="text-red-600">*</Text>
              </Text>
              <TextInput
                value={form.bvn}
                onChangeText={(t) => handleChange("bvn", t)}
                placeholder=""
                keyboardType="number-pad"
                className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            {/* Phone + DOB */}
            <View className="flex-row gap-3 mb-4">
              <View className="flex-1">
                <Text className="text-sm font-medium text-neutral-700 mb-1">
                  Phone Number <Text className="text-red-600">*</Text>
                </Text>
                <TextInput
                  value={form.phone}
                  onChangeText={(t) => handleChange("phone", t)}
                  placeholder=""
                  keyboardType="phone-pad"
                  className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              <View className="flex-1">
                <Text className="text-sm font-medium text-neutral-700 mb-1">
                  Date Of Birth <Text className="text-red-600">*</Text>
                </Text>
                <TextInput
                  value={form.dob}
                  onChangeText={(t) => handleChange("dob", t)}
                  placeholder=""
                  className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Title + First Name */}
            <View className="flex-row gap-3 mb-4">
              <View className="flex-1">
                <Text className="text-sm font-medium text-neutral-700 mb-1">
                  Title <Text className="text-red-600">*</Text>
                </Text>
                <TextInput
                  value={form.title}
                  onChangeText={(t) => handleChange("title", t)}
                  placeholder=""
                  className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              <View className="flex-1">
                <Text className="text-sm font-medium text-neutral-700 mb-1">
                  First Name <Text className="text-red-600">*</Text>
                </Text>
                <TextInput
                  value={form.firstName}
                  onChangeText={(t) => handleChange("firstName", t)}
                  placeholder=""
                  className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Middle + Last Name */}
            <View className="flex-row gap-3 mb-4">
              <View className="flex-1">
                <Text className="text-sm font-medium text-neutral-700 mb-1">
                  Middle Name <Text className="text-red-600">*</Text>
                </Text>
                <TextInput
                  value={form.middleName}
                  onChangeText={(t) => handleChange("middleName", t)}
                  placeholder=""
                  className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              <View className="flex-1">
                <Text className="text-sm font-medium text-neutral-700 mb-1">
                  Last Name <Text className="text-red-600">*</Text>
                </Text>
                <TextInput
                  value={form.lastName}
                  onChangeText={(t) => handleChange("lastName", t)}
                  placeholder=""
                  className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Gender + Other Number */}
            <View className="flex-row gap-3 mb-4">
              <View className="flex-1">
                <Text className="text-sm font-medium text-neutral-700 mb-1">
                  Gender <Text className="text-red-600">*</Text>
                </Text>
                <TextInput
                  value={form.gender}
                  onChangeText={(t) => handleChange("gender", t)}
                  placeholder="Enter"
                  className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              <View className="flex-1">
                <Text className="text-sm font-medium text-neutral-700 mb-1">
                  Other Number
                </Text>
                <TextInput
                  value={form.otherNumber}
                  onChangeText={(t) => handleChange("otherNumber", t)}
                  placeholder="Enter"
                  keyboardType="phone-pad"
                  className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Email */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-neutral-700 mb-1">
                Email
              </Text>
              <TextInput
                value={form.email}
                onChangeText={(t) => handleChange("email", t)}
                placeholder="Enter email"
                keyboardType="email-address"
                className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                placeholderTextColor="#9CA3AF"
              />
              {form.email && !form.email.includes("@") && (
                <Text className="text-xs text-red-600 mt-1">Invalid Email</Text>
              )}
            </View>

            {/* Address */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-neutral-700 mb-1">
                Residential Address <Text className="text-red-600">*</Text>
              </Text>
              <TextInput
                value={form.address}
                onChangeText={(t) => handleChange("address", t)}
                placeholder="Enter Address"
                multiline
                className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-4 text-sm"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>
          {/* Next Button */}
            <Pressable
              onPress={() => console.log("Form Submitted:", form)}
              className="bg-white border border-red-500 rounded-lg py-3 items-center"
            >
              <Text className="text-red-600 font-semibold">Next</Text>
            </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
