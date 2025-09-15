// // components/OtpModal.tsx

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ActivityIndicator,
//   Modal,
//   StyleSheet,
// } from "react-native";

// type OtpModalProps = {
//   visible: boolean;
//   onClose: () => void;
//   onValidate: (otp: string) => Promise<void>; // parent handles API call
// };

// export default function OtpModal({
//   visible,
//   onClose,
//   onValidate,
// }: OtpModalProps) {
//   const [otp, setOtp] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleValidate = async () => {
//     if (otp.trim() === "") {
//       setError("Input field can't be empty");
//       return;
//     }
//     if (otp.length !== 8) {
//       setError("OTP must be 8 digits");
//       return;
//     }
//     setError("");
//     setLoading(true);
//     try {
//       await onValidate(otp);
//     } catch (err) {
//       setError("Invalid OTP, try again");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal visible={visible} transparent animationType="fade">
//       <View style={styles.overlay}>
//         <View style={styles.content}>
//           {/* Close button */}
//           <TouchableOpacity style={styles.closeButton} onPress={onClose}>
//             <Text style={{ fontSize: 18, color: "white" }}>✕</Text>
//           </TouchableOpacity>

//           {/* Title & Subtitle */}
//           <Text style={styles.title}>Validate Token</Text>
//           <Text style={styles.subtitle}>
//             Please input your 8 digit code from your hardware token.
//           </Text>

//           {/* OTP Boxes */}
//           <View style={styles.otpContainer}>
//             {Array.from({ length: 8 }).map((_, i) => (
//               <View
//                 key={i}
//                 style={[styles.otpBox, otp[i] ? styles.otpBoxFilled : null]}
//               >
//                 <Text style={styles.otpText}>{otp[i] || ""}</Text>
//               </View>
//             ))}
//           </View>

//           {/* Hidden input */}
//           <TextInput
//             style={styles.hiddenInput}
//             keyboardType="number-pad"
//             maxLength={8}
//             value={otp}
//             onChangeText={setOtp}
//             autoFocus
//           />

//           {/* Error */}
//           {error ? <Text style={styles.errorText}>{error}</Text> : null}

//           {/* Validate button */}
//           <TouchableOpacity
//             style={styles.validateButton}
//             onPress={handleValidate}
//             disabled={loading}
//           >
//             {loading ? (
//               <ActivityIndicator color="#fff" />
//             ) : (
//               <Text style={styles.validateButtonText}>Validate Token</Text>
//             )}
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );
// }

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   content: {
//     width: "85%",
//     backgroundColor: "white",
//     borderRadius: 12,
//     padding: 20,
//     alignItems: "center",
//   },
//   closeButton: {
//     backgroundColor: "red",
//     borderRadius: 50,
//     width: 28,
//     height: 28,
//     alignItems: "center",
//     justifyContent: "center",
//     position: "absolute",
//     top: -10,
//     right: -10,
//   },
//   title: { fontSize: 20, fontWeight: "bold", marginTop: 10 },
//   subtitle: {
//     fontSize: 14,
//     color: "#555",
//     textAlign: "center",
//     marginVertical: 10,
//   },
//   otpContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginVertical: 20,
//   },
//   otpBox: {
//     width: 35,
//     height: 40,
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     justifyContent: "center",
//     alignItems: "center",
//     marginHorizontal: 3,
//   },
//   otpBoxFilled: { borderColor: "red" },
//   otpText: { fontSize: 18, fontWeight: "bold" },
//   hiddenInput: { position: "absolute", opacity: 0 },
//   errorText: { color: "red", marginBottom: 10 },
//   validateButton: {
//     backgroundColor: "red",
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     width: "100%",
//     alignItems: "center",
//   },
//   validateButtonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });
