// // components/MainTabBar.tsx
// import React from "react";
// import { View, Text, TouchableOpacity, Image } from "react-native";
// import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
// import { Ionicons } from "@expo/vector-icons";
// import { icons } from "@/constants/icons"; // uses your project icons

// const TabItem = ({
//   label,
//   focused,
//   onPress,
//   iconImage,
//   ionicon,
// }: {
//   label: string;
//   focused: boolean;
//   onPress: () => void;
//   iconImage?: any;
//   ionicon: keyof typeof Ionicons.glyphMap;
// }) => {
//   const active = focused ? "text-red-600" : "text-gray-500";
//   const tint = focused ? "#D70900" : "#9CA3AF";

//   return (
//     <TouchableOpacity
//       onPress={onPress}
//       className="flex-1 items-center justify-center py-2"
//       activeOpacity={0.8}
//     >
//       {iconImage ? (
//         <Image source={iconImage} style={{ width: 22, height: 22, tintColor: tint }} />
//       ) : (
//         <Ionicons name={ionicon} size={22} color={tint} />
//       )}
//       <Text className={`text-xs mt-1 ${active}`}>{label}</Text>
//     </TouchableOpacity>
//   );
// };

// export default function MainTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
//   const items = [
//     { key: "index", label: "Home", img: (icons as any)?.home, ion: "home" as const },
//     { key: "account", label: "Account", img: (icons as any)?.plus, ion: "add-circle" as const },
//     { key: "services", label: "Services", img: (icons as any)?.services, ion: "construct" as const },
//     { key: "settings", label: "Settings", img: (icons as any)?.settings, ion: "settings" as const },
//   ];

//   return (
//     <View className="absolute left-4 right-4 bottom-4">
//       <View className="bg-white rounded-3xl px-3 py-2 shadow-lg shadow-black/10 border border-gray-100 flex-row">
//         {items.map((it, index) => {
//           const isFocused = state.index === index;
//           return (
//             <TabItem
//               key={it.key}
//               label={it.label}
//               focused={isFocused}
//               onPress={() => {
//                 const route = state.routes[index];
//                 const event = navigation.emit({
//                   type: "tabPress",
//                   target: route.key,
//                   canPreventDefault: true,
//                 });
//                 if (!isFocused && !event.defaultPrevented) {
//                   navigation.navigate(route.name as never);
//                 }
//               }}
//               iconImage={it.img}
//               ionicon={it.ion}
//             />
//           );
//         })}
//       </View>
//     </View>
//   );
// }
