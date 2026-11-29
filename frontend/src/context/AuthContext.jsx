import { useEffect, useRef, useState } from "react";
import { AuthContext } from "./authContextDef.js";
import {
  localGetCurrentUser,
  localLoginMember,
  localLoginStaff,
  localLogout,
  localProvisionAdmin,
  localRegisterMember,
  subscribeToStore,
} from "../services/localStore.js";

// ─── Role mapping shared by all login paths ───────────────────────────────────
function mapRole(roleString) {
  if (roleString === "member") return "member";
  if (roleString === "ngo_admin") return "org";
  if (roleString === "platform_admin") return "admin";
  return null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => localGetCurrentUser());
  const [role, setRole] = useState(() => {
    const cur = localGetCurrentUser();
    return cur ? mapRole(cur.role) : null;
  });
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  const isMountedRef = useRef(true);

  // Synchronize with localStore changes (e.g. across tabs or profile updates)
  useEffect(() => {
    isMountedRef.current = true;
    const unsubscribe = subscribeToStore((store) => {
      if (!isMountedRef.current) return;
      if (store.currentUser) {
        setUser(store.currentUser);
        setRole(mapRole(store.currentUser.role));
      } else {
        setUser(null);
        setRole(null);
      }
    });

    return () => {
      isMountedRef.current = false;
      unsubscribe();
    };
  }, []);

  // ─── registerMember ────────────────────────────────────────────────────────
  const registerMember = async ({ code, nickname, password, avatarId }) => {
    setAuthError(null);
    setLoading(true);
    try {
      const res = localRegisterMember({ code, nickname, password, avatarId });
      if (!res.ok) {
        setAuthError(res.error);
        return { ok: false, error: res.error };
      }
      setUser(res.user);
      setRole("member");
      return { ok: true, user: res.user };
    } catch (err) {
      const msg = err.message || "Registration failed";
      setAuthError(msg);
      return { ok: false, error: msg };
    } finally {
      if (isMountedRef.current) setLoading(false);
    }
  };

  // ─── loginMember ──────────────────────────────────────────────────────────
  const loginMember = async ({ nickname, password }) => {
    setAuthError(null);
    setLoading(true);
    try {
      const res = localLoginMember({ nickname, password });
      if (!res.ok) {
        setAuthError(res.error);
        return { ok: false, error: res.error };
      }
      setUser(res.user);
      setRole("member");
      return { ok: true, user: res.user };
    } catch (err) {
      const msg = err.message || "Login failed";
      setAuthError(msg);
      return { ok: false, error: msg };
    } finally {
      if (isMountedRef.current) setLoading(false);
    }
  };

  // ─── loginStaff ───────────────────────────────────────────────────────────
  const loginStaff = async ({ email, password }) => {
    setAuthError(null);
    setLoading(true);
    try {
      const res = localLoginStaff({ email, password });
      if (!res.ok) {
        setAuthError(res.error);
        return { ok: false, error: res.error };
      }
      const mappedRole = mapRole(res.user.role);
      setUser(res.user);
      setRole(mappedRole);
      return { ok: true, user: res.user, role: mappedRole };
    } catch (err) {
      const msg = err.message || "Staff login failed";
      setAuthError(msg);
      return { ok: false, error: msg };
    } finally {
      if (isMountedRef.current) setLoading(false);
    }
  };

  // ─── provisionAdmin ────────────────────────────────────────────────────────
  const provisionAdmin = async ({ setupKey, name, email, password }) => {
    setAuthError(null);
    setLoading(true);
    try {
      const res = localProvisionAdmin({ setupKey, name, email, password });
      if (!res.ok) {
        setAuthError(res.error);
        return { ok: false, error: res.error };
      }
      setUser(res.user);
      setRole("admin");
      return { ok: true, user: res.user };
    } catch (err) {
      const msg = err.message || "Admin setup failed";
      setAuthError(msg);
      return { ok: false, error: msg };
    } finally {
      if (isMountedRef.current) setLoading(false);
    }
  };

  // ─── logout ───────────────────────────────────────────────────────────────
  const logout = async () => {
    localLogout();
    setUser(null);
    setRole(null);
    setAuthError(null);
    return { ok: true };
  };

  const contextValue = {
    user,
    role,
    loading,
    authError,
    loginMember,
    loginStaff,
    registerMember,
    provisionAdmin,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}
