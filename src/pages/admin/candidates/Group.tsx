import { useState, useEffect } from "react";
import { supabase } from "../../../supabaseClient";

const AdminGroupPage = () => {
  const [groupName, setGroupName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [groups, setGroups] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchGroups = async () => {
    const { data } = await supabase
      .from("groups")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setGroups(data);
  };

  useEffect(() => { fetchGroups(); }, []);

  const handleAddGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName || !file) return alert("Group Name and Photo are required");

    setIsSubmitting(true);
    try {
      // 1. Define the storage path: group/filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `group/${fileName}`;

      // 2. Upload file to "candidates" bucket
      const { error: uploadError } = await supabase.storage
        .from("candidates")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 3. Get the Public URL
      const { data: { publicUrl } } = supabase.storage
        .from("candidates")
        .getPublicUrl(filePath);

      // 4. Insert into "groups" table
      const { error: insertError } = await supabase.from("groups").insert([
        { 
          group_name: groupName, 
          group_photo: publicUrl, 
          total_votes: 0 
        }
      ]);

      if (insertError) throw insertError;

      // Success
      setGroupName("");
      setFile(null);
      // Reset the file input field manually
      (document.getElementById('fileInput') as HTMLInputElement).value = "";
      fetchGroups();
   
      
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-h-screen bg-gray-50 p-8 overflow-scroll">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Manage Groups</h1>

        <form onSubmit={handleAddGroup} className="bg-white p-6 rounded-2xl shadow-sm border mb-10">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Add New Group</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Group Name (e.g. Group 10)"
              className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />
            <input
              id="fileInput"
              type="file"
              accept="image/*"
              className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
            />
          </div>
          <button
            disabled={isSubmitting}
            className="mt-4 w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isSubmitting ? "Uploading..." : "Add Group"}
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map((g) => (
            <div key={g.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border">
              <img 
                src={g.group_photo} 
                alt={g.group_name} 
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-gray-800">{g.group_name}</h3>
                <p className="text-sm text-gray-500">{g.total_votes} votes</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminGroupPage;