import { useAuth } from "../../hooks/useAuth";


function teacherDashboard() {
    const {signOut}=useAuth();
  return (
    <div>teacherDashboard
        <button onClick={()=>signOut()}>sing out</button>
    </div>
  )
}

export default teacherDashboard