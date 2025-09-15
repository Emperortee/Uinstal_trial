// app/(auth)/login.tsx
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert,
  ActivityIndicator,
  SafeAreaView,
  Pressable,
  Linking,
  Image,
  BackHandler,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useRouter } from "expo-router";
import * as Device from "expo-device";
import { icons } from "@/constants/icons";
import EastIcon from "../../assets/east.svg";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../hooks/useAuth";
import { login, verifyOtp, AuthResponse } from "../../service/auth_service";

export default function LoginScreen() {
  const router = useRouter();
  const {
    setUser,
    setToken,
    setCheckFacial,
    email,
    setEmail,
    password,
    setPassword,
  } = useAuth();

  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpVisible, setOtpVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [validError, setError] = useState("");
  const [link, setLink] = useState("");
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [isPasswordValid, setIsPasswordValid] = useState(false);

  const otpInputRef = useRef<TextInput>(null);

  // Prevent accidental back exit on Android while on login
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (router.canGoBack()) {
          router.back();
          return true;
        }
        return false; // exit app if root
      }
    );
    return () => backHandler.remove();
  }, []);

  const handleValidEmail = (val: string) => {
    const reg =
      /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

    if (!val) {
      setLink("");
      setError("Email address must be entered");
      setIsEmailValid(false);
    } else if (!reg.test(val)) {
      setLink("");
      setError("Enter a valid email address");
      setIsEmailValid(false);
    } else {
      setEmail(val.trim());
      setError("");
      setLink("");
      setIsEmailValid(true);
    }
  };

  const validatePassword = (val: string) => {
    if (!val) {
      setError("Password must not be empty");
      setLink("");
      setIsPasswordValid(false);
    } else {
      setError("");
      setLink("");
      setIsPasswordValid(true);
    }
  };

  const openURL = (url: string) => {
    Linking.openURL(url);
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError("Input fields can't be empty");
      setLink("");
      return;
    }
    if (!isEmailValid || !isPasswordValid) {
      setError("Please enter a valid email and password");
      setLink("");
      return;
    }

    setLoading(true);
    try {
      const result: AuthResponse = await login({ email, password });

      if (result.success && result.data) {
        if (result.data.requiresOtp) {
          setOtpVisible(true);
        } else {
          setUser(result.data.user);
          setToken(result.data.authToken);
          setCheckFacial(result.data.checkFacial);
          router.replace("/(main)/(home)/dashboard");
        }
      } else {
        setError(result.message || "Invalid credentials");
      }
    } catch (err: any) {
      setError("Login error: " + (err?.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setOtpError("Input field can't be empty");
      return;
    }
    if (otp.length !== 8) {
      setOtpError("OTP must be 8 digits");
      return;
    }

    setOtpError("");
    setOtpLoading(true);

    const payload = {
      email,
      token: otp,
      deviceId:
        Device.osInternalBuildId ??
        Device.osBuildId ??
        Device.deviceName ??
        "unknown",
    };

    try {
      const result: AuthResponse = await verifyOtp(payload);

      if (result.success && result.data) {
        if (result.data.user.newUser) {
          Alert.alert(
            "Default password!",
            "Your default password is a one time password and will be disabled",
            [
              {
                text: "Ok",
                onPress: () =>
                  router.replace({
                    pathname: "../(auth)/change-password",
                    params: { email: result.data?.user.email },
                  }),
              },
            ]
          );
        } else {
          setUser(result.data.user);
          setToken(result.data.authToken);
          setCheckFacial(result.data.checkFacial);
          setOtpVisible(false);
          router.replace("/(main)/(home)/dashboard");
        }
      } else {
        setOtpError(result.message || "Invalid OTP");
      }
    } catch (err: any) {
      setOtpError(
        "OTP verification error: " + (err?.message || "Unknown error")
      );
    } finally {
      setOtpLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="always"
        contentContainerStyle={{ flexGrow: 1 }}
      >
      {/* 🔹 Header with back arrow + logo */}
 <View className="flex-1 bg-white px-3 py-14">
      {/* UBA Logo */}
      <View className="items-end mb-2 mr-3">
        <Image
          source={icons.welcome}
          style={{ width: 80, height: 40 }}
          resizeMode="contain"
        />
      </View>

      {/* Back Arrow */}
      <View className="mb-12 mr-auto pl-4">
        <TouchableOpacity onPress={() => router.back()}>
          <View className="mt-auto self-end">
              <EastIcon width={24} height={24} />
            </View>
        </TouchableOpacity>
      </View>


        {/* 🔹 Login Form */}
        <View className="flex-1 px-5 mt-12">
          <Text className="text-3xl font-semibold text-black font-montserrat mb-1">
            Login
          </Text>
          <Text className="text-gray-700 font-medium text-sm mb-12">
            Enter your details to login
          </Text>

          {validError ? (
            <View className="flex-row items-center p-3 mb-4 bg-red-50 rounded-md">
              <Ionicons name="warning-outline" size={18} color="red" />
              <Pressable
                onPress={() => {
                  if (link.trim()) openURL("https:" + link);
                }}
              >
                <Text className="text-red-600 text-sm font-medium pl-2 underline">
                  {validError}
                </Text>
              </Pressable>
            </View>
          ) : null}

          {/* Email */}
          <Text className="text-black mb-2 font-medium">Email address</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-3 py-3 mb-5"
            placeholder="Email address"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(text) => {
              setEmail(text.trim());
              handleValidEmail(text);
            }}
          />

          {/* Password */}
          <Text className="text-black mb-2 font-medium">Password</Text>
          <View className="flex-row items-center border border-gray-300 rounded-lg px-2 mb-3">
            <TextInput
              className="flex-1 py-3"
              placeholder="Password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                validatePassword(text);
              }}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={14}
              color="gray"
              className="mr-2" 
              />

            </TouchableOpacity>
          </View>

          {/* Forgot password - aligned like screenshot */}
          <View className="flex-row justify-end mb-10">
            <Text className="text-xs text-gray-700">Forgot password? </Text>
            <Text className="text-xs text-gray-700">Click </Text>
            <Pressable onPress={() => router.push("../(auth)/forgot-password")}>
              <Text className="text-xs font-bold text-gray-800">Here</Text>
            </Pressable>
            <Text className="text-xs text-gray-700"> to reset</Text>
          </View>

          {/* Login button */}
          <TouchableOpacity
            className={`bg-red-700 py-4 rounded-lg items-center ${
              loading ? "opacity-70" : ""
            }`}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-base font-bold">Login</Text>
            )}
          </TouchableOpacity>
        </View>
        </View>
      </KeyboardAwareScrollView>

      {/* 🔹 OTP Modal */}
      <Modal
        visible={otpVisible}
        transparent
        animationType="fade"
        onShow={() => setTimeout(() => otpInputRef.current?.focus(), 300)}
      >
        <View className="flex-1 bg-black/50 justify-center items-center -mx-2">
          <View className="w-10/12 bg-layoutBg rounded-md p-5 min-h-[26rem] items-center relative">
            <TouchableOpacity
              className="bg-red-700 rounded-full w-7 h-7 items-center justify-center absolute -top-2 -right-0"
              onPress={() => setOtpVisible(false)}
            >
              <Text className="text-white text-lg">✕</Text>
            </TouchableOpacity>

            <Text className="text-2xl font-bold mt-16">Validate Token</Text>
            <Text className="text-base text-gray-700 text-center my-6">
              Please input your 8 digit code from your hardware token.
            </Text>

            {/* Tap to refocus hidden input */}
            <TouchableOpacity
              onPress={() => otpInputRef.current?.focus()}
              activeOpacity={1}
            >
              <View className="flex-row justify-between my-3 mb-12">
                {Array.from({ length: 8 }).map((_, i) => (
                  <View
                    key={i}
                    className={`w-9 h-10 border rounded-md mx-1 justify-center items-center ${
                      otp[i] ? "border-red-600" : "border-gray-300"
                    }`}
                  >
                    <Text className="text-lg font-bold">{otp[i] || ""}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>

            {/* Hidden input */}
            <TextInput
              ref={otpInputRef}
              style={{
                position: "absolute",
                width: 1,
                height: 1,
                opacity: 0.01,
              }}
              keyboardType="numeric"
              maxLength={8}
              value={otp}
              onChangeText={setOtp}
            />

            {otpError ? (
              <Text className="text-red-600 mb-3">{otpError}</Text>
            ) : null}

            <TouchableOpacity
              className={`border border-red-600 py-3 px-5 rounded-lg w-full items-center ${
                otpLoading ? "opacity-70" : ""
              }`}
              onPress={handleVerifyOtp}
              disabled={otpLoading}
            >
              {otpLoading ? (
                <ActivityIndicator color="red" />
              ) : (
                <Text className="text-red-600 text-base font-bold">
                  Validate Token
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
