import { useState, useEffect } from "react";
import type { Category } from "../../../api/categories_service";
import { useCategories } from "../../../hooks/useCategories";
import { useSettings } from "../../../hooks/useSettings";

type NewCategory = {
  name: string;
  max_score: number;
  weight: number;
};

function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newcatrgories, setNewCategories] = useState<NewCategory[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const {
    categories: Categories,
    addCategories,
    deleteCategories,
    updateCategories,
    deleting,
    isLoading,
  } = useCategories();
  const {updateWeights}=useSettings();
  useEffect(() => {
    if (Categories) setCategories(Categories);
  }, [Categories]);

  const previousweight = categories.reduce((s, c) => s + c.weight, 0);
  const addedweight = newcatrgories.reduce((s, c) => s + c.weight, 0);
  const totalWeight = previousweight + addedweight;
  const isOverWeight = totalWeight > 100;

  const isGlobalLoading = isLoading || deleting;

  const updateCategory = (
    id: string,
    field: keyof Category,
    value: string | number
  ) => {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, [field]: value } : c
      )
    );
  };

  const addnewCategory = (
    index: number,
    field: keyof NewCategory,
    value: string | number
  ) => {
    setNewCategories((prev) =>
      prev.map((c, i) =>
        i === index ? { ...c, [field]: value } : c
      )
    );
  };

  const addCategory = () => {
    setNewCategories((prev) => [
      ...prev,
      { name: "", max_score: 0, weight: 0 },
    ]);
  };

  const deleteCategory = async (id: string) => {
    // Optimistic UI update
    const prevCategories = categories;
    setCategories((prev) => prev.filter((c) => c.id !== id));

    try {
      await deleteCategories([{ id }]);
    } catch (err) {
      setCategories(prevCategories);
      console.error("Delete failed:", err);
    }
  };

  const deleteNewCategory = (index: number) => {
    setNewCategories((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await updateWeights(totalWeight); 
      await updateCategories(
        categories.map((c) => ({
          id: c.id,
          name: c.name,
          max_score: c.max_score,
          weight: c.weight,
        }))
      );

      if (newcatrgories.length) {
        await addCategories(newcatrgories);
        setNewCategories([]);
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (isGlobalLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-black text-slate-400 animate-pulse">
        LOADING CRITERIA...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-200">
      <div className="w-full max-w-xl bg-white border border-slate-300 rounded-[2.5rem] p-6 shadow-2xl">

        <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
          <div>
            <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight">Category Setup</h1>
            <p className="text-blue-700 text-[10px] font-bold uppercase tracking-widest">
              {isSaving ? "Syncing with Supabase..." : "Connected to Supabase"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Total Weight</p>
            <p className={`text-3xl font-black leading-none ${isOverWeight ? "text-red-600" : "text-slate-900"}`}>
              {totalWeight}<span className="text-base text-slate-400 ml-1">/100</span>
            </p>
          </div>
        </div>

        <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
          {categories.length === 0 && newcatrgories.length=== 0 && (
            <div className="text-center py-10 text-slate-400 font-bold uppercase text-xs">
              No categories found. Click below to add one.
            </div>
          )}
          
          {categories.map((cat) => (
            <div key={cat.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 transition-all hover:border-slate-300">
              <div className="grid grid-cols-12 gap-3 items-end">
                <div className="col-span-12 md:col-span-5">
                  <label className="text-[10px] font-black text-slate-500 uppercase mb-1 block">Category Name</label>
                  <input
                    type="text"
                    value={cat.name}
                    onChange={(e) => updateCategory(cat.id, "name", e.target.value)}
                    className="w-full bg-white border-2 border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-900"
                  />
                </div>

                <div className="col-span-5 md:col-span-3">
                  <label className="text-[10px] font-black text-slate-500 uppercase mb-1 block text-center">Max Score</label>
                  <input
                    type="number"
                    value={cat.max_score || ""}
                    onChange={(e) => updateCategory(cat.id, "max_score", Number(e.target.value))}
                    className="w-full bg-white border-2 border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 text-center"
                  />
                </div>

                <div className="col-span-5 md:col-span-3">
                  <label className="text-[10px] font-black text-slate-500 uppercase mb-1 block text-center">Weight %</label>
                  <input
                    type="number"
                    value={cat.weight || ""}
                    onChange={(e) => updateCategory(cat.id, "weight", Number(e.target.value))}
                    className="w-full bg-white border-2 border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-blue-700 text-center"
                  />
                </div>

                <div className="col-span-2 md:col-span-1 flex justify-center pb-2">
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="text-red-600 font-black text-xs hover:bg-red-50 p-2 rounded-lg"
                  >
                    DEL
                  </button>
                </div>
              </div>
            </div>
          ))}

          {newcatrgories.length !== 0 &&
            newcatrgories.map((cat, id) => (
              <div key={id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 transition-all hover:border-slate-300">
                <div className="grid grid-cols-12 gap-3 items-end">
                  <div className="col-span-12 md:col-span-5">
                    <label className="text-[10px] font-black text-slate-500 uppercase mb-1 block">Category Name</label>
                    <input
                      type="text"
                      value={cat.name}
                      onChange={(e) => addnewCategory(id, "name", e.target.value)}
                      className="w-full bg-white border-2 border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-900"
                    />
                  </div>

                  <div className="col-span-5 md:col-span-3">
                    <label className="text-[10px] font-black text-slate-500 uppercase mb-1 block text-center">Max Score</label>
                    <input
                      type="number"
                      value={cat.max_score || ""}
                      onChange={(e) => addnewCategory(id, "max_score", Number(e.target.value))}
                      className="w-full bg-white border-2 border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 text-center"
                    />
                  </div>

                  <div className="col-span-5 md:col-span-3">
                    <label className="text-[10px] font-black text-slate-500 uppercase mb-1 block text-center">Weight %</label>
                    <input
                      type="number"
                      value={cat.weight || ""}
                      onChange={(e) => addnewCategory(id, "weight", Number(e.target.value))}
                      className="w-full bg-white border-2 border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-blue-700 text-center"
                    />
                  </div>

                  <div className="col-span-2 md:col-span-1 flex justify-center pb-2">
                    <button
                      onClick={() => deleteNewCategory(id)}
                      className="text-red-600 font-black text-xs hover:bg-red-50 p-2 rounded-lg"
                    >
                      DEL
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {isOverWeight && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-700 text-[10px] font-black uppercase text-center tracking-tighter">
              Error: Total weight ({totalWeight}%) exceeds 100%!
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3">
          <button
            onClick={addCategory}
            disabled={isSaving}
            className="w-full py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all disabled:opacity-50"
          >
            + Add New Category
          </button>

          <button
            onClick={handleSave}
            disabled={isOverWeight || (categories.length === 0 && newcatrgories.length===0) || isSaving}
            className="w-full py-4 bg-slate-900 text-white font-black rounded-xl hover:bg-blue-700 disabled:opacity-20 transition-all shadow-xl uppercase tracking-[0.2em] text-xs"
          >
            {isSaving ? "Syncing..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CategoryList;
