import { supabase } from "../supabaseClient";


/**
 * FETCH: Get all groups ordered by name or creation
 */
export const fetchGroups = async () => {
  const { data, error } = await supabase
    .from("groups")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Error fetching groups:", error);
    return [];
  }
  return data;
};

/**
 * UPDATE: Increment vote using the RPC function we created
 */
export const voteForGroup = async (groupId: string, userId: string) => {
  const { error } = await supabase.rpc("cast_couple_vote", {
    group_id: groupId, // Must match the SQL parameter name
    user_id: userId,   // Must match the SQL parameter name
  });

  if (error) {
    console.error("Error casting vote:", error);
    return { success: false, message: error.message };
  }
  return { success: true };
};