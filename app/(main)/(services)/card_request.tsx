// app/(main)/(services)/card_request.tsx

import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
} from "react-native";

export default function NewCard() {
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountAddress, setAccountAddress] = useState("");
  const [bvn, setBvn] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cardName, setCardName] = useState("");
  const [signature, setSignature] = useState("");
  const [branch, setBranch] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        contentContainerClassName="px-6 pb-16"
        showsVerticalScrollIndicator={false}
    
      >

        <View
             className="bg-layoutBg rounded-lg p-4 "
             style={{
               shadowColor: "#000",
               shadowOffset: { width: 0, height: 2 },
               shadowOpacity: 0.1,
               shadowRadius: 3,
               elevation: 1, // Android
          }}
      >
        {/* Account Number */}
        <View className="bg-layoutBg rounded-lg p-2">
          <Text className="text-[16px] font-semibold text-neutral-800 mt-2 mb-4">
            Account Number
          </Text>
          <View className="bg-slate-100 rounded-lg border border-gray-200">
            <TextInput
              placeholder="Enter Account Number"
              keyboardType="number-pad"
              value={accountNumber}
              onChangeText={setAccountNumber}
              className="p-3 text-[14px] text-neutral-800"
              placeholderTextColor="#000000"
            />
          </View>
        </View>
</View>
        {/* Fill Form */}
        <View className="bg-layoutBg rounded-lg px-6 py-4 mt-0.5 mb-4">
          <Text className="text-[16px] font-semibold text-neutral-800 mt-2 mb-4">
            Fill Form
          </Text>

          {/* Account Name */}
          <View className="bg-slate-200 rounded-md py-2 mb-6">
            <TextInput
              placeholder="Account Name"
              value={accountName}
              onChangeText={setAccountName}
              className="p-3 text-[14px] font-medium "
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Account Address */}
          <View className="bg-slate-200 rounded-md py-2 mb-6">
            <TextInput
              placeholder="Account Address"
              value={accountAddress}
              onChangeText={setAccountAddress}
              className="p-3 text-[14px] font-medium "
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* BVN */}
         <View className="bg-slate-200 rounded-md py-2 mb-6">
            <TextInput
              placeholder="BVN"
              keyboardType="number-pad"
              value={bvn}
              onChangeText={setBvn}
              className="p-3 text-[14px] font-medium"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Phone */}
          <View className="bg-slate-200 rounded-md py-2 mb-6">
            <TextInput
              placeholder="Phone Number"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              className="p-3 text-[14px] font-medium"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Email */}
         <View className="bg-slate-200 rounded-md py-2 mb-6">
            <TextInput
              placeholder="Email Address"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              className="p-3 text-[14px] font-medium"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Card Name */}
          <View className="bg-slate-100 rounded-md border border-gray-200 mb-3">
            <TextInput
              placeholder="Card Name *"
              value={cardName}
              onChangeText={setCardName}
              className="px-3 py-5 text-[14px] text-neutral-800"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Signature */}
          <Text className="text-[16px] font-medium text-neutral-800 mt-2 mb-4">
            Customer Signature *
          </Text>
          <Pressable className="bg-slate-100 rounded-xl items-center border border-gray-300 mb-3 px-3 py-5">
            <Text className="text-[14px]  text-gray-400">
              Click here to sign
            </Text>
          </Pressable>

          {/* Branch */}
          <Text className="text-[16px] font-semibold text-neutral-800 mt-2 mb-4">
            Pickup Branch *
          </Text>
          <View className="bg-slate-50 rounded-lg border border-gray-300 mb-3">
            <TextInput
              placeholder="Select Branch"
              value={branch}
              onChangeText={setBranch}
              className="px-3 py-5 text-[14px]"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>
        

        {/* Submit Button */}
        <Pressable className="bg-red-600 rounded-lg py-4 items-center mt-4">
          <Text className="text-white text-[16px] font-semibold">
            Next
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
