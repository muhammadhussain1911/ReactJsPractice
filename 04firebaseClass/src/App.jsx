
import './App.css'
import {getDatabase, onValue, ref, remove, set} from 'firebase/database'
import { app } from './Firebase'
import { useEffect, useState } from 'react'

function App() {
  const [studentData, setStudentData] = useState(null);

  function dataPrint(userId, name, age, email) {
    const db = getDatabase(app)
    set(ref(db, 'user/'+userId), {
        userName: name,
        userAge: age,
        userEmail: email
    })
  }
  function removeStudent(key) {
    const db = getDatabase(app);
    const studentRef = ref(db, 'user/'+key);
    remove(studentRef);
  }
  useEffect(()=>{
    const db = getDatabase(app);
    const studentRef = ref(db, "user")
    onValue(studentRef, (snapShot)=> {
      const data = snapShot.val();
      console.log(data);
      setStudentData(data);
    })
  }, [])

  return (
    <>
     <h1>Add Data</h1>
     <button onClick={() => {dataPrint(9876, "Hussain", 25, "hussain@gmail.com")}}>Add Data</button>
     <div>
      { studentData && Object.entries(studentData).map(([key, value])=>{
        return (
          <div key= {key}>
            <p style={{backgroundColor: "purple", color: 'yellow'}}>{value.userName } {value.userAge} {value.userEmail}</p>
            <button key= {key} onClick={()=>{removeStudent(key)}}>Delete</button>
          </div>
        )
        
      }
      ) }
     </div>
    </>
  )
}

export default App
