// service/auth_service.ts
// ✅ Pure dummy service (no fetch). Matches your original types & shape.
// import {APP_BASE_URL, KEY} from '@env';
import * as Device from "expo-device";
import { AES } from "react-native-crypto-js";

export interface User {
  id: string;
  name: string;
  email: string;
  newUser?: boolean;
  [key: string]: any;
}

export interface AuthData {
  user: User;
  authToken: string; // used by your context after OTP
  checkFacial: boolean;
  requiresOtp?: boolean; // used by your login screen to show the OTP modal
}

export interface AuthResponseSuccess {
  success: true;
  message: string;
  data: AuthData;
}

export interface AuthResponseError {
  success: false;
  message: string;
  data?: undefined;
}

export type AuthResponse = AuthResponseSuccess | AuthResponseError;

export interface LoginPayload {
  email: string;
  password: string;
  deviceType?: string;
  deviceId?: string;
}

export interface VerifyOtpPayload {
  email: string;
  token: string;
  deviceId?: string;
}

// ---- DUMMY HELPERS ----
const VALID_EMAIL = "test@uba.com";
const VALID_PASSWORD = "password123";
const FAKE_TOKEN = "12345678";

const BaseUrl: string = process.env.EXPO_PUBLIC_API_URL!;
// ---- LOGIN (no network) ----
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  try {
    console.log(BaseUrl);
    const email = payload.email?.trim().toLowerCase();
    payload.password = AES.encrypt(
      payload.password,
      process.env.EXPO_PUBLIC_KEY
    ).toString();
    payload.deviceType = "mobile";
    payload.deviceId = Device.modelId;
    console.log(payload, Device.osVersion);
    const res = await fetch(`${BaseUrl}/auth/login`, {
      headers: {
        "Content-Type": "application/json",
        "allow-access": "true",
      },
      method: "POST",
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
  }

  // if (email === VALID_EMAIL && password === VALID_PASSWORD) {
  //   // Tell the UI to open the OTP modal
  //   return {
  //     success: true,
  //     message: "OTP required",
  //     data: {
  //       user: {
  //         id: "u1",
  //         name: "Test UBA",
  //         email: VALID_EMAIL,
  //         newUser: false,
  //       },
  //       authToken: "", // empty on purpose until OTP is verified
  //       checkFacial: false,
  //       requiresOtp: true,
  //     },
  //   };
  // }

  // return { success: false, message: "Invalid credentials" };
}

// ---- VERIFY OTP (no network) ----
export async function verifyOtp(
  payload: VerifyOtpPayload
): Promise<AuthResponse> {
  try {
    const email = payload.email;
    const token = payload.token;
    console.log(payload);

    // Accept any 8-digit code (you use Array.from({ length: 8 }) in the UI)
    const isEightDigits = /^[0-9]{8}$/.test(token);

    // if (!isEightDigits) {
    //   return
    // }
    const res = await fetch(`${BaseUrl}/auth/verifyauth`, {
      headers: {
        "Content-Type": "application/json",
        "allow-access": "true",
      },
      method: "POST",
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}
