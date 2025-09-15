import { Stack, useRouter } from "expo-router";
import { Pressable, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

const BackButton = () => {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.back()}
      style={{
        marginLeft: 8,
        backgroundColor: "rgba(255,255,255,0.2)",
        borderRadius: 6,
        padding: 8,
      }}
    >
      <Ionicons name="arrow-back" size={16} color="#fff" />
    </Pressable>
  );
};

const NotificationButton = () => (
  <View
    style={{
      marginRight: 12,
      backgroundColor: "rgba(255,255,255,0.2)",
      borderRadius: 6,
      padding: 8,
    }}
  >
    <Ionicons name="notifications-outline" size={16} color="#fff" />
  </View>
);

export default function ServicesLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#D70900" },
        headerTintColor: "#fff",
        headerTitleAlign: "center",
        headerRight: () => <NotificationButton />,
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: "Services", headerLeft: () => null }}
      />
      <Stack.Screen
     name="block_card"
     options={{ title: "Card Re-issuance", headerLeft: () => <BackButton /> }}
    />

      <Stack.Screen
        name="card_request"
        options={{ title: "New Card", headerLeft: () => <BackButton /> }}
      />
    </Stack>
  );
}
