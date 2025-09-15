import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import BlockIcon from "../../../assets/block.svg";
import CardIcon from "../../../assets/card.svg";
import ForwardIcon from "../../../assets/forward_icon.svg";

const shadow = {
  shadowColor: "#000",
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const Services = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pb-40"
        showsVerticalScrollIndicator={false}
      >
        <View className="mt-3 justify-between mx-3">
          {/* Card Request */}
          <Link href="/(main)/(services)/card_request" asChild>
            <Pressable
              className="flex-1 h-44 rounded-lg bg-slate-100 p-4"
              style={shadow}
            >
              <View className="h-10 w-10">
                <CardIcon width={36} height={36} />
              </View>
              <Text className="mt-4 text-[15px] font-semibold text-neutral-700 text-left">
                Card Request
              </Text>
              <View className="mt-auto self-end">
                <ForwardIcon width={14} height={14} />
              </View>
            </Pressable>
          </Link>

          {/* Block Channel */}
          <Link href="/(main)/(services)/block_card" asChild>
            <Pressable
              className="flex-1 h-44 rounded-lg bg-slate-100 mt-10 p-4"
              style={shadow}
            >
              <View className="h-10 w-10">
                <BlockIcon width={36} height={36} />
              </View>
              <Text className="mt-4 text-[15px] font-semibold text-neutral-700 text-left">
                Block Channel
              </Text>
              <View className="mt-auto self-end">
                <ForwardIcon width={14} height={14} />
              </View>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Services;
