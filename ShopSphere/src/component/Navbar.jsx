import React from 'react'
import './Navbar.css'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
        <ul className='nav'>
            <p className='heading'>Frontend</p>
            <li className="list">
              <Link to="home">HOME</Link>
            </li>
            <li className="list">
               <Link to="about">ABOUT</Link>
            </li>
            <li className="list">
               <Link to="contact">CONTACT</Link>
            </li>
            <li className="list">
               <Link to="service">SERVICE</Link>
            </li>
            <li className="list">
              <Link to="state">State</Link>
            </li>
            <li className="list">
               <Link to="effect">Effect</Link>
            </li>
            <li className="list">
               <Link to="userdata">Fetch User</Link>
            </li>
            <li className="list">
               <Link to="props">Props</Link>
            </li>
            <li className="list">
               <Link to="reducer">Reducer</Link>
            </li>
             <li className="list">
               <Link to="user">User</Link>
            </li>
            <li className="list">
               <Link to="/">Login</Link>
            </li>
            <li className="list">
               <Link to="fileupload">Upload File</Link>
            </li>
            <li className="list">
               <Link to="aichat">AI Chat</Link>
            </li>
            <li className="list">
               <Link to="course">Course</Link>
            </li>
            <li className="list">
               <Link to="todo">Todo</Link>
            </li>
            <li className="list">
               <Link to="todoapi">TodoApi</Link>
            </li>
            <li className="list">
               <Link to="socket">SocketEg</Link>
            </li>

             <li className="list">
               <Link to="student">Student</Link>
            </li>

        </ul>
    </div>
  )
}

export default Navbar




