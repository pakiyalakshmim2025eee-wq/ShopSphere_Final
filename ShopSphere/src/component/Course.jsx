import React from 'react'
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
const Course = () => {
    const navigate = useNavigate();
     const CourseList = [
        {CId : 1,CourseName : " Java Script"},
        {CId : 2,CourseName : " Java"},
        {CId : 3,CourseName : " Mern"}
     ]
    const handleClick = (id) =>{
         navigate(`course/${id}`);
    }

  return (
    <div>
        {CourseList.map((course)=>(
            <button key={course.CId} onClick={()=>handleClick(course.CId)}>{course.CourseName}</button>
        ))}
        <Outlet/>
    </div>
  )
}

export default Course