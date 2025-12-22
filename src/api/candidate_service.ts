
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

    const { data, error } = await supabase
    .storage
    .from('candidates')
    .remove([filePath]);

  if (error) {
    console.error('Error deleting files:', error);
  } else {
    console.log('Files deleted successfully:', data);
  }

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
      group_no:data.group,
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
export const getCandidateBaseOnGender=async(gender:string)=>{
  
   const {data,error}=await supabase.from("candidates").select("*").eq("gender",gender);
  if(error){
    console.log("Fetch Error",error);
   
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
export const getCandidatesbyGroup=async()=>{
  const {data,error}=await supabase.from("candidates").select("*").order("gender",{ascending:false});
  
      if(error){
        console.log("Group Candidate Error:",error);
        throw error;
      }

   
    const items = data ?? [];

    
    const groupBy = <T, K extends PropertyKey>(arr: T[], keyFn: (item: T) => K) =>
      arr.reduce((acc: Record<string, T[]>, item) => {
        const key = String(keyFn(item));
        if (!acc[key]) acc[key] = [];
        acc[key].push(item);
        return acc;
      }, {});

    const result = groupBy(items, (item: any) => item.group_no);
    console.log(result);
    return result;
  }
