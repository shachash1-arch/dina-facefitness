import { useNavigate } from "react-router-dom";
import { supabase, ApiError } from "@/lib/supabase";

// Shared handling for "not logged in" / "logged in on another device".
export function useAuthErrorHandler() {
  const navigate = useNavigate();
  return async (err: unknown) => {
    if (err instanceof ApiError && err.code === "other_device") {
      await supabase.auth.signOut({ scope: "local" });
      navigate("/login?reason=other_device");
      return true;
    }
    if (err instanceof ApiError && err.status === 401) {
      navigate("/login");
      return true;
    }
    return false;
  };
}
