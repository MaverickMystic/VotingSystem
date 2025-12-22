import { supabase } from "../supabaseClient";

export type Category = {
  id: string;
  name: string;
  max_score:number;
  weight:number;
};

export type NewCategory = {
  name: string;
  max_score:number;
  weight:number;
};
export type UpdateCategory = {
  id: string;
  name: string;
  max_score:number;
  weight:number;
};

export const fetchCategories = async (): Promise<Category[]> => {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
};

export const addCategories = async (
  categories: NewCategory[]
): Promise<Category[]> => {
  const { data, error } = await supabase
    .from("categories")
    .insert(categories)
    .select();

  if (error) throw error;
  return data;
};
export const deleteCategories = async (
  categories: { id: string }[]
) => {
  const ids = categories.map((c) => c.id);

  const { data, error } = await supabase
    .from("categories")
    .delete()
    .in("id", ids);

  if (error) throw error;
  return data;
};
export const updateCategories = async (
  previousCategories: Category[],
  categories: UpdateCategory[]
): Promise<Category[]> => {

  const previousMap = new Map(
    previousCategories.map((c) => [c.id, c])
  );

  const changedCategories = categories.filter((cat) => {
    const prev = previousMap.get(cat.id);
    if (!prev) return false;

    return (
      prev.name !== cat.name ||
      prev.max_score !== cat.max_score ||
      prev.weight !== cat.weight
    );
  });


  if (changedCategories.length === 0) {
    return [];
  }

  const updates = changedCategories.map((category) =>
    supabase
      .from("categories")
      .update({
        name: category.name,
        max_score: category.max_score,
        weight: category.weight,
      })
      .eq("id", category.id)
      .select()
      .single()
  );

  const results = await Promise.all(updates);

 
  const updateError = results.find((r) => r.error)?.error;
  if (updateError) throw updateError;

 
  return results.map((r) => r.data);
};



