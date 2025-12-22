import { supabase } from "../supabaseClient";

export interface VotingSettings {
  id: number;
  is_active: boolean;
  has_ended: boolean;
  voting_locked: boolean;
  teacher_weight: number;
  student_weight: number;
}

export type UpdateVotingSettings = Partial<Omit<VotingSettings, "id">>;

export const settingsService = {
  getSettings: async (): Promise<VotingSettings> => {
    const { data, error } = await supabase
      .from("settings")
      .select("*")
      .eq("id", 1)
      .single();

    if (error) throw error;
    return data as VotingSettings;
  },

  updateSettings: async (
    updates: UpdateVotingSettings
  ): Promise<VotingSettings> => {
    const { data, error } = await supabase
      .from("settings")
      .update(updates)
      .eq("id", 1)
      .select()
      .single();

    if (error) throw error;
    return data as VotingSettings;
  },
  updateTotalweight: async (teacher_weight: number) => {
    const student_weight: number = 100 - teacher_weight;

    const {data, error } = await supabase
      .from("settings")
      .update({
        teacher_weight: teacher_weight,
        student_weight: student_weight,
      })
      .eq("id", 1);

    if (error) throw error;
    return data ;
  },
};
