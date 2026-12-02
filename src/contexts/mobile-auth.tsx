import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type EmployeeSession = {
  access_token: string;
  employee_id: number;
  full_name: string;
};

type MobileAuthContextValue = {
  session: EmployeeSession | null;
  signIn: (session: EmployeeSession) => void;
  signOut: () => void;
};

const MobileAuthContext = createContext<MobileAuthContextValue | null>(null);

export function MobileAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<EmployeeSession | null>(null);
  const value = useMemo(
    () => ({
      session,
      signIn: (nextSession: EmployeeSession) => setSession(nextSession),
      signOut: () => setSession(null),
    }),
    [session]
  );

  return <MobileAuthContext.Provider value={value}>{children}</MobileAuthContext.Provider>;
}

export function useMobileAuth() {
  const context = useContext(MobileAuthContext);
  if (!context) throw new Error("useMobileAuth harus digunakan di dalam MobileAuthProvider.");
  return context;
}
