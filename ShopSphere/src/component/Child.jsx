import React from 'react'

const Child = ({name,email,mobile,mark,dept,isActive}) => {
  return (
    <div>
       <b> <p>NAME : {name}</p> </b>
        <p>Email : {email}</p>
        <p>MobileNo. : {mobile}</p>
        <h2>Department</h2>
        <p>Programming language : {dept.PL}</p>
        <p>Full Stack : {dept.Stack}</p>
        {mark.map((m,i)=>
        <p key={i}>{`Mark ${i+1} : ${m}`}</p>
        )}
        <p>Status : {isActive?"Active":"Offline"}</p>
    </div>
  )
}

export default Child
