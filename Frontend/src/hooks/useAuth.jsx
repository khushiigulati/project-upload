

import { useAuth as useAuthContext } from "../context/AuthContext";

const useAuth = () => {
  const { user, token, logout } = useAuthContext();

  return {
    user,
    token,
    role: user?.role || null,
    isLoggedIn: !!user,
    isAdmin: user?.role === "admin",
    logout,
  };
};

export default useAuth;