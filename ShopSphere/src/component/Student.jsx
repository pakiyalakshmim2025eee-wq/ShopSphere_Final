import React from 'react'
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
const Student = () => {
    const navigate = useNavigate();
     const StudentList = [
        {SId : 1,StudentName : " Pakiya"},
        {SId : 2,StudentName : " Priya"},
        {SId : 3,StudentName : " Sandhiya"}
     ]
    const handleClick = (id) =>{
         navigate(`student/${id}`);
    }

  return (
    <div>
        {StudentList.map((Student)=>(
            <button key={Student.SId} onClick={()=>handleClick(Student.SId)}>{Student.StudentName}</button>
        ))}
        <Outlet/>
    </div>
  )
}

export default Student