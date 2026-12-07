
import React from 'react'
import { useParams } from 'react-router-dom'

const StudentDetails = () => {

    const { id } = useParams();

    const StudentList = [
        {
            SId: 1,
            StudentName : "Pakiya",
            description: "EEE"
        },
        {
            SId: 2,
            StudentName: "Priya",
            description: "CSE"
        },
        {
            SId: 3,
            StudentName: "Sandhiya",
            description: "CCE"
        }
    ]

    const Student = StudentList.filter(
        (Student) => Number(id) === Student.SId
    )

    console.log(Student)

    return (
        <div>
            {Student.map((s) => (
                <>
                    <h1>Student Detail of {id}</h1>
                    <p>Student Name : {s.StudentName}</p>
                    <p>Department : {s.description}</p>
                </>
            ))}
        </div>
    )
}

export default StudentDetails