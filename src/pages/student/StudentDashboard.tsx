import { useAuth } from "../../hooks/useAuth"

function StudentDashboard() {
    const{signOut}=useAuth()
  return (
    <div>
        StudentDashboard
        <button onClick={()=>signOut()}>
            <h1>sign out</h1>
        </button>
        </div>
  )
}

export default StudentDashboard