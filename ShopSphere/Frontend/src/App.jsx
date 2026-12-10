
import React from 'react'

import Navbar from './component/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Parent from './component/Parent'
import Counter from './component/Counter'

import Login from './Auth/Login'

import Effect from './Hooks/Effect'
import FetchApi from './Hooks/FetchApi'
import Reducer from './Hooks/Reducer'

import Dashboard from './component/Dashboard'
import Upload from './pages/FileUpload'
import { Routes, Route } from "react-router-dom"

import Course from './component/Course'
import CourseDetails from './component/CourseDetails'
import Todo from './component/Todo'
import './App.css'
import { ContextProvider } from './Hooks/NameContext'
import Student from './component/Student'
import StudentDetails from './component/StudentDetails'
import User from './component/User'
import NotFound from './pages/NotFound'
import ErrorBoundary from './component/ErrorBoundary'
import TodoApi from './component/TodoApi'
import AIChat from './pages/AIChat'
import SocketEg from './pages/SocketEg'

const App = () => {
  return (
    <>
      {/* <Navbar /> */}

      <Routes>

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<Dashboard />}>

          <Route path="home" element={<Home name="Pakiyalakshmi" />} />

          <Route path="about" element={<About />} />

          <Route path="contact" element={<Contact />} />

          <Route path="service" element={
            <ErrorBoundary>
            <Service />
            </ErrorBoundary>
          }/>

          <Route path="state" element={<Counter />} />

          <Route path="effect" element={<Effect />} />

          <Route path="userdata" element={<FetchApi />} />

          <Route path="props" element={<Parent />} />

          <Route path="reducer" element={<Reducer />} />
          <Route path="todo" element={<Todo/>}/>
          <Route path="todoapi" element={<TodoApi/>}/>
          <Route path="fileupload" element={<Upload/>}/>

          <Route path="user" element={<User />} />
           <Route path="socket" element={<SocketEg />} />
          <Route path="aichat" element={<AIChat/>} />
          {/* Course Routes */}
          <Route path="course" element={<Course />}>
            <Route path=":id" element={<CourseDetails />} />
          </Route>

          {/* Student Routes */}
          <Route path="student" element={<Student />}>
            <Route path=":id" element={<StudentDetails />} />
          </Route>

        </Route>

        {/* Login Route */}
        <Route path="/" element={<Login />} />
        <Route path="*" element={<NotFound/>}></Route>

      </Routes>

    </>
  )
}

export default App
