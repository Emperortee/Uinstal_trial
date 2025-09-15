// app/(main)/(home)/_layout.tsx
import { Stack, useRouter } from "expo-router";
import { Image, View, Pressable } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { icons } from "@/constants/icons";

const NotificationButton = () => (
  <View
    style={{
      marginRight: 12,
      backgroundColor: "rgba(258, 258, 258, 0.2)",
      borderRadius: 6,
      padding: 8,
      // elevation: 2,
    }}
  >
    <Ionicons name="notifications-outline" size={16} color="#fff" />
  </View>
);

const BackButton = () => {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.back()}
      style={{
        marginLeft: 8,
        backgroundColor: "rgba(258, 258, 258, 0.2)",
        borderRadius: 6,
        padding: 8,
        // elevation: 2,
      }}
    >
      <Ionicons name="arrow-back" size={16} color="#fff" />
    </Pressable>
  );
};

export default function HomeLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#D70900" },
        headerTintColor: "#fff",
        headerTitleAlign: "center",
        headerRight: () => <NotificationButton />,
      }}
    >
      {/* Dashboard → logo on left */}
      <Stack.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          headerLeft: () => (
            <Image
              source={icons.white_logo}
              style={{ width: 100, height: 30, marginLeft: -30 }}
              resizeMode="contain"
            />
          ),
        }}
      />

      {/* Subscreens */}
      <Stack.Screen
        name="block_channel"
        options={{ title: "Block Channel", headerLeft: () => <BackButton /> }}
      />
      <Stack.Screen
        name="card_request"
        options={{ title: "Cards", headerLeft: () => <BackButton /> }}
      />
      <Stack.Screen
        name="account_in_queue"
        options={{ title: "Account Opening", headerLeft: () => <BackButton /> }}
      />
      <Stack.Screen
        name="account_generated"
        options={{ title: "Account Opening", headerLeft: () => <BackButton /> }}
      />
      <Stack.Screen
        name="failed_account"
        options={{ title: "Account Opening", headerLeft: () => <BackButton /> }}
      />
    </Stack>
  );
}
