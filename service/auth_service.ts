// service/auth_service.ts
// ✅ Pure dummy service (no fetch). Matches your original types & shape.

export interface User {
  id: string;
  name: string;
  email: string;
  newUser?: boolean;
  [key: string]: any;
}

export interface AuthData {
  user: User;
  authToken: string;        // used by your context after OTP
  checkFacial: boolean;
  requiresOtp?: boolean;    // used by your login screen to show the OTP modal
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

// ---- LOGIN (no network) ----
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const email = payload.email?.trim().toLowerCase();
  const password = payload.password;

  if (email === VALID_EMAIL && password === VALID_PASSWORD) {
    // Tell the UI to open the OTP modal
    return {
      success: true,
      message: "OTP required",
      data: {
        user: {
          id: "u1",
          name: "Test UBA",
          email: VALID_EMAIL,
          newUser: false,
        },
        authToken: "",          // empty on purpose until OTP is verified
        checkFacial: false,
        requiresOtp: true,
      },
    };
  }

  return { success: false, message: "Invalid credentials" };
}

// ---- VERIFY OTP (no network) ----
export async function verifyOtp(payload: VerifyOtpPayload): Promise<AuthResponse> {
  const email = payload.email?.trim().toLowerCase();
  const token = payload.token;

  // Accept any 8-digit code (you use Array.from({ length: 8 }) in the UI)
  const isEightDigits = /^[0-9]{8}$/.test(token);

  if (email === VALID_EMAIL && isEightDigits) {
    return {
      success: true,
      message: "OTP verified",
      data: {
        user: {
          id: "u1",
          name: "Test UBA",
          email: VALID_EMAIL,
          newUser: false,
        },
        authToken: FAKE_TOKEN,   // now you’ll store this in context
        checkFacial: false,
        requiresOtp: false,
      },
    };
  }

  return { success: false, message: "Invalid OTP" };
}
