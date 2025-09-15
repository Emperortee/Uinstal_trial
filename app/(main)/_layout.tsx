import React from "react";
import { View, Text, Image, Pressable } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Tabs } from "expo-router";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { icons } from "@/constants/icons";
import HomeLight from "@/assets/bottomTabIcons/home_light.svg";
import HomeRed from "@/assets/bottomTabIcons/home_red.svg";
import AddLight from "@/assets/bottomTabIcons/add_light.svg";
import AddRed from "@/assets/bottomTabIcons/add_red.svg";
import ServicesLight from "@/assets/bottomTabIcons/services_light.svg";
import Services from "@/assets/bottomTabIcons/services.svg";
import SettingsLight from "@/assets/bottomTabIcons/settings_light.svg";
import SettingsRed from "@/assets/bottomTabIcons/settings_red.svg";
import { Ionicons } from "@expo/vector-icons";

const ACTIVE = "#D70900";
const INACTIVE = "#E20F00";

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const getIcon = (routeName: string, isFocused: boolean) => {
    switch (routeName) {
      case "(home)":
        return isFocused ? HomeLight : HomeRed;
      case "(account)":
        return isFocused ? AddLight : AddRed;
      case "(services)":
        return isFocused ? ServicesLight : Services;
      case "(settings)":
        return isFocused ? SettingsLight : SettingsRed;
      default:
        return HomeLight;
    }
  };

  const getLabel = (routeName: string, options: any) =>
    options.tabBarLabel ?? options.title ?? routeName;

  return (
    <View
      style={{
        position: "absolute",
        left: 14,
        right: 14,
        bottom: 18,
        borderRadius: 16,
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#E5E7EB",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
      }}
    >
      <View className="flex-row items-center justify-between px-3 py-2 rounded-3xl">
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const { options } = descriptors[route.key];
          const label = getLabel(route.name, options);
          const IconComponent = getIcon(route.name, isFocused);

         const onPress = () => {
          const event = navigation.emit({
          type: "tabPress",
            target: route.key,
          canPreventDefault: true,
        });

        if (!isFocused && !event.defaultPrevented) {
          if (route.name === "(account)") {
          navigation.navigate("(account)", { screen: "index" }); // always reset to index
            } else {
            navigation.navigate(route.name);
         }
       }
      };


          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              className="flex-1 items-center justify-center"
            >
              <View
                className={`items-center justify-center px-3 py-1 ${
                  isFocused ? "bg-red-700 rounded-xl" : ""
                }`}
              >
                <IconComponent
                  width={20}
                  height={20}
                  fill={isFocused ? "#fff" : INACTIVE}
                  style={{ marginBottom: 12, marginTop: 12 }}
                />
                <Text
                  className={`text-[11px] font-bold ${
                    isFocused ? "text-white" : "text-red-700"
                  }`}
                >
                  {label}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function MainLayout() {
  return (
    <>
      <StatusBar style="light" backgroundColor={ACTIVE} />

      <Tabs
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerStyle: { backgroundColor: ACTIVE },
          headerTintColor: "#fff",
          headerTitleAlign: "center",
          headerLeft: () => (
            <Image
              source={icons.white_logo}
              style={{ width: 100, height: 30, marginLeft: -16 }}
              resizeMode="contain"
            />
          ),
          headerRight: () => (
            <View
              style={{
                marginRight: 24,
                backgroundColor: "rgba(258, 258, 258, 0.2)",
                borderRadius: 6,
                padding: 8,
                // elevation: 2,
              }}
            >
              <Ionicons name="notifications-outline" size={16} color="#fff" />
            </View>
          ),
        }}
      >
        <Tabs.Screen
          name="(home)"
          options={{
            tabBarLabel: "Home",
            headerShown: false, // handled by (home)/_layout
          }}
        />
        <Tabs.Screen
          name="(account)"
          options={{ tabBarLabel: "Account", headerShown: false }}
         />

        <Tabs.Screen
          name="(services)"
          options={{ tabBarLabel: "Services", headerShown: false }}
        />
        <Tabs.Screen
          name="(settings)"
          options={{ tabBarLabel: "Settings", headerShown: false }}
        />
      </Tabs>
    </>
  );
}
