import { supabase } from "../supabaseClient";

type UserData = {
  username: string;
  email: string;
  password: string;
  role: string;
};
export const addUser = async ({
  username,
  email,
  password,
  role,
}: UserData) => {
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: email,
    password: password,
  });
  if (authError) {
    console.log("Auth Error:", authError);
    throw authError;
  }
  const userId = authData.user?.id;
  if (!userId) {
    throw new Error("User ID not found after sign up");
  }
  const { data, error } = await supabase.from("profiles").insert({
    id: userId,
    username: username,
    email: email,
    role: role,
  });
  if (error) {
    console.log("Insert Error:", error);
    throw error;
  }
  return data;
};
export const getUsers=async(from:number,to:number)=>{
    const {data,error}=await supabase.from("profiles").select("*").range(from,to);
    if(error){
        console.log("Fetch Users Error:",error);
        throw error;
    }
    return data;
}
