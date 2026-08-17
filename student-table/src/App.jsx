
import Counter from "./Components"
// import students from "./data"
function App() {

  
  // const getStatus=(marks,attendance)=>{
  //   if(marks>50 && attendance>60){
  //     return "Pass";
  //   }
  //   else if(marks>50 && attendance<60){
  //     return "Attendance Shortage";
  //   }
  //   else{
  //     return "Fail";
  //   }
  // }
    return (

    // <table border="1">
    //   <thead>
    //     <th>Name</th>
    //     <th>Course</th>
    //     <th>Marks</th>
    //     <th>Attendence</th>
    //     <th>Final Status</th>
    //   </thead>
    //   <tbody>
    //    { students.map((student)=>(
    //     <tr key={student.id}>
    //       <td>{student.name}</td>
    //       <td>{student.course}</td>
    //       <td>{student.marks}</td>
    //       <td>{student.attendance}</td>
    //       <td>{getStatus(student.marks,student.attendance)}</td>
    //     </tr>


    //     ))}
    //   </tbody>
    // </table>

    <>
      <Counter/>

  
    </>
  )
}

export default App