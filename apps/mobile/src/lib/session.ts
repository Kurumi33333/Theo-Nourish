import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
const key = "nourish.refresh.v1";
// No persistence fallback on web; anonymous preview only.
export async function readRefreshToken(): Promise<string | null> {
  return Platform.OS === "web" ? null : SecureStore.getItemAsync(key);
}
export async function writeRefreshToken(value: string): Promise<void> {
  if (Platform.OS === "web") throw new Error("SECURE_STORAGE_UNAVAILABLE");
  await SecureStore.setItemAsync(key, value, {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}
export async function forgetRefreshToken(): Promise<void> {
  if (Platform.OS !== "web") await SecureStore.deleteItemAsync(key);
}
