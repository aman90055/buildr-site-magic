export function getAuthEntryMode(mode: string | null): "login" | "signup" {
  return mode === "signup" ? "signup" : "login";
}