import { supabase } from "../supabaseClient";

export const castStudentVote = async ({ studentId, candidateId }: { 
  studentId: string, 
  candidateId: string, 
  gender: string 
}) => {

  const { data, error } = await supabase
    .from("student_votes")
    .insert({
      student_id: studentId,
      candidate_id: candidateId,
    });

  if (error) throw error;
  return data;
};