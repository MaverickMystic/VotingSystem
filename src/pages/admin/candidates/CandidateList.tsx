
import {  useState } from "react";
import CandidateCard from "../../../components/admin/CandidateCard";
import { useMaleCandidates } from "../../../hooks/useMaleCandidates";
import { useFemaleCandidates } from "../../../hooks/useFemaleCandidates";
import { supabase } from "../../../supabaseClient";


function CandidateList() {
   const { data: Malecandidates = [] ,isLoading:MaleCandidateLoading,isError:MaleCandidateError,refetch:malerefetch} =  useMaleCandidates();
   const {data:Femalecandidates=[],isLoading:FemaleCandidateLoading,isError:FemaleCandidateError,refetch:femalerefetch} = useFemaleCandidates();
  const [selectedCandidate, setSelectedCandidate] = useState< string| null>(null);
  const handleCandidateClick = (id: string) => {
    if(selectedCandidate === id){
      setSelectedCandidate(null);
    }
    else{
      setSelectedCandidate(id);

    }
  }
  if(MaleCandidateLoading || FemaleCandidateLoading){
    return <div>Loading candidates...</div>
  }
  if(MaleCandidateError || FemaleCandidateError){
    return <div>Error loading candidates. Please try again later.</div>
  }
  const deletecandidate=async()=>{
     const {error}=await supabase.from("candidates").delete().eq("id",selectedCandidate);
   if(error){
    return error;
   }
   malerefetch();
   femalerefetch();
  }
  return (
    <div className="w-full flex flex-col items-center justify-center bg-gray-50" >
      <div className=" w-full my-1  flex flex-col items-center justify-center  ">
        <h1 className="text-3xl font-semibold text-blue-300 font-mono mt-3">
          KING & QUEEN{" "}
        </h1>
        <h1 className="text-3xl font-semibold text-blue-300 font-mono">
          SELECTIONS
        </h1>
      </div>

      <div className="w-full h-full gap-10 grid  grid-cols-2 ">
        <div className="ms-10 flex flex-col">
          <div className="flex items-center  mb-2 ">
            {" "}
            <h1 className="w-full text-lg text-blue-300 font-semibold text-center">
              Male Candidates
            </h1>

          </div>
          <div
            className="flex flex-col gap-3 overflow-y-auto hide-scrollbar"
            style={{ maxHeight: "70vh" }}
          >
            {Malecandidates.map((candidate) => (
               <div onClick={()=>handleCandidateClick(candidate.id)} key={candidate.id} className={selectedCandidate === candidate.id ? "border-2 border-cyan-400 rounded-xl  ":""}>
                     <CandidateCard
                key={candidate.id}
                id={candidate.id}
                name={candidate.name}
                photoUrl={candidate.photo_url}
              />
               </div>
            ))}
          </div>
        </div>

        <div className="me-10 flex flex-col">
          <h2 className="w-full text-center text-lg text-blue-300 font-semibold mb-2">
            Female Candidates
          </h2>
          <div
            className="flex flex-col gap-3 overflow-y-auto hide-scrollbar"
            style={{ maxHeight: "70vh" }}
          >
            {Femalecandidates.map((candidate) => (
              <div onClick={()=>handleCandidateClick(candidate.id)} key={candidate.id} className={selectedCandidate === candidate.id ? "border-2 border-cyan-400 rounded-xl ":""}>
                  <CandidateCard
                key={candidate.id}
                id={candidate.id}
                name={candidate.name}
                photoUrl={candidate.photo_url}
              />
              </div>
            ))}
          </div>
        </div>
      </div>
   {
    selectedCandidate && (
         <button onClick={deletecandidate} className="absolute bottom-10 px-3 py-1 bg-blue-400 border border-blue-200 rounded-full font-semibold  hover:bg-blue-500 hover:text-white transition duration-300">
          DELETE
      </button>
    )
   }
    </div>
  );
}

export default CandidateList;
