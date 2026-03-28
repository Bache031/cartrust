"use client";

import { createContext, useContext, useEffect, useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

interface Profile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "customer" | "workshop";
}

interface Workshop {
  id: string;
  name: string;
  city: string;
  plan: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  workshop: Workshop | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  workshop: null,
  loading: true,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [workshop, setWorkshop] = useState<Workshop | null>(null);
  const [loading, setLoading] = useState(true);
  const supabaseRef = useRef(createClient());

  useEffect(() => {
    const supabase = supabaseRef.current;

    async function fetchProfile(userId: string) {
      const { data: profileData } = await supabase
        .from("profiles")
        .select("id, name, email, phone, role")
        .eq("id", userId)
        .single();

      if (profileData) {
        setProfile(profileData as Profile);

        if (profileData.role === "workshop") {
          const { data: workshopData } = await supabase
            .from("workshops")
            .select("id, name, city, plan")
            .eq("owner_id", userId)
            .single();

          if (workshopData) setWorkshop(workshopData as Workshop);
        }
      }
    }

    async function init() {
      try {
        const { data: { user: currentUser } } = await supabase.auth.getUser();
        if (currentUser) {
          setUser(currentUser);
          await fetchProfile(currentUser.id);
        }
      } catch {
        // Not authenticated
      } finally {
        setLoading(false);
      }
    }

    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event: string, session: { user: User } | null) => {
      if (event === "SIGNED_IN" && session?.user) {
        setUser(session.user);
        await fetchProfile(session.user.id);
      } else if (event === "SIGNED_OUT") {
        setUser(null);
        setProfile(null);
        setWorkshop(null);
      }
    });

    return () => { subscription.unsubscribe(); };
  }, []);

  async function signOut() {
    await supabaseRef.current.auth.signOut();
    setUser(null);
    setProfile(null);
    setWorkshop(null);
    window.location.href = "/";
  }

  return (
    <AuthContext.Provider value={{ user, profile, workshop, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
