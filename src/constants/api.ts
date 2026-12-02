export const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://10.130.96.87:8001"
).replace(/\/$/, "");
