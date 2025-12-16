import type { CandidateData } from "../schema/CandidateSchema";
import { supabase } from "../supabaseClient";

export const addCandidate = async (data: CandidateData) => {

  const photoExtension = data.photo.name.split(".").pop();
  const photoname = `${Date.now()}.${photoExtension}`;
const filePath = `${data.gender}/${photoname}`;
  const { error: uploadError } = await supabase.storage
    .from("candidates")
    .upload(filePath,data.photo);

  if (uploadError) 
  {
    console.log("Upload Error:", uploadError);
    throw uploadError;
  }

    const { data: imageData } = supabase.storage
    .from("candidates")
    .getPublicUrl(filePath);

      const { error: insertError } = await supabase
    .from("candidates")
    .insert({
      name: data.name,
      gender: data.gender,
      age: data.age,
      height: data.height,
        major: data.major,
      photo_url: imageData.publicUrl,
    });

  if (insertError){
    console.log("Insert Error:", insertError);
    throw insertError;

  }
};
export const getMaleCandidates=async()=>{
    const {data,error}=await supabase.from("candidates").select("*").eq("gender","male");
    if(error){
        console.log("Fetch Error:",error);
        throw error;
    }
        
  return data;
}
export const getFemaleCandidates=async()=>{
    const {data,error}=await supabase.from("candidates").select("*").eq("gender","female");
    if(error){
        console.log("Fetch Error:",error);
        throw error;
    }
    return data;

}
export const deleteCandidate=async(id:string)=>{
    const {data,error}=await supabase.from("candidates").delete().eq("id",id);
    if(error){
        console.log("Delete Error:",error);
        throw error;
    }
    return data;
}