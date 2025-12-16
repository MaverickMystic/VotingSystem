import { supabase } from "../supabaseClient";

export const addCategory=async(name:string)=>{
    const {data,error}=await supabase.from("categories").insert({name});
    if(error){
        console.log("Add Category Error:",error);
        throw error;
    }
    return data;
}
export const getCategories=async()=>{
    const {data,error}=await supabase.from("categories").select("*");
    if(error){
        console.log("Fetch Categories Error:",error);
        throw error;
    }
    return data;
}
export const deleteCategory=async(id:string)=>{
    const {data,error}=await supabase.from("categories").delete().eq("id",id);
    if(error){
        console.log("Delete Category Error:",error);
        throw error;
    }
    return data;
}