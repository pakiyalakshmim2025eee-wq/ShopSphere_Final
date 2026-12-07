import React from 'react'
import Child from './Child'
const Parent = () => {
  return (
    <div>
        <Child name = "Pakiyalakshmi"
        email = "pakiya@gmail.com"
        mobile = {9944862206}
        mark = {[99,98,97,96,95]}
        dept = {{
            PL : "JavaScript",
            Stack : "MERN"
        }}
        isActive = {true}
        />
        <Child name = "Santhiya"
        email = "sandhiya@gmail.com"
        mobile = {9944862206}
        mark = {[98,97,99,98,100]}
        dept = {{
            PL : "JavaScript",
            Stack : "MERN"
        }}
        isActive = {false}
        />

    </div>
  )
}

export default Parent