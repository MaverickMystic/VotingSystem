import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addCategories, deleteCategories, fetchCategories, updateCategories, type Category, type NewCategory, type UpdateCategory } from "../api/categories_service";


export const useCategories = () => {
  const queryClient = useQueryClient();


  const categoriesQuery = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });


  const addMutation = useMutation({
    mutationFn: (categories: NewCategory[]) =>
      addCategories(categories),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });


  const deleteMutation = useMutation({
    mutationFn: (categories: { id: string }[]) =>
      deleteCategories(categories),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });


  const updateMutation = useMutation({
    mutationFn: (categories: UpdateCategory[]) => {
      const previousCategories =
        queryClient.getQueryData<Category[]>(["categories"]);

      if (!previousCategories) {
        throw new Error("Categories cache not found");
      }

      return updateCategories(previousCategories, categories);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });


  return {
    // data
    categories: categoriesQuery.data,
    isLoading: categoriesQuery.isLoading,
    error: categoriesQuery.error,

    // actions
    addCategories: addMutation.mutate,
    deleteCategories: deleteMutation.mutate,
    updateCategories: updateMutation.mutate,
    
    // states
    adding: addMutation.isPending,
    deleting: deleteMutation.isPending,
    updating: updateMutation.isPending,
  };
};
