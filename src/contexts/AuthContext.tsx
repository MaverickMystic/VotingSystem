import type { User } from "@supabase/supabase-js";
import { createContext, useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

type Profile = {
  id: string;
  role: "admin" | "student" | "teacher";
  has_votemale:boolean;
  has_votefemale:boolean;
  has_couplevote:boolean;
};

type AuthContextType = {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);
export const AuthContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadsession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUser(session?.user ?? null);

      if (session?.user) {
        fetchProfile(session.user.id);
      }
      setLoading(false);
    };
    loadsession();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("role,id,has_votemale,has_votefemale,has_couplevote")
      .eq("id", userId)
      .single();

    if (!error) {
      setProfile(data);
    }
  };

  const signIn = async (username: string, password: string) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("email")
      .eq("username", username)
      .single();

    if (error || !data) {
      throw new Error("Invalid username");
    }
     
    const {error:signInError}=await supabase.auth.signInWithPassword({
        email:data.email,
        password:password
    });
    if(signInError){
        throw new Error("Invalid password");
    }
  };

  const signOut=async()=>{
    await supabase.auth.signOut();
    Object.keys(localStorage).forEach((key) => {
    if (key.startsWith("sb-")) {
      localStorage.removeItem(key);
    }
  });
    setProfile(null);
    setUser(null);
  }
  return <AuthContext.Provider value={{user,loading,profile,signIn,signOut}}>{children}</AuthContext.Provider>;
};

export default AuthContext;
