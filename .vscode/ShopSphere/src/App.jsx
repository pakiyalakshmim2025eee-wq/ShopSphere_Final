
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

import { Routes, Route } from "react-router-dom"

import Course from './components/Course'
import CourseDetails from './components/CourseDetails'

import './App.css'
import { ContextProvider } from './Hooks/NameContext'
import Student from './components/Student'
import StudentDetails from './components/StudentDetails'
import User from './components/User'
import NotFound from './pages/NotFound'
import ErrorBoundary from './component/ErrorBoundary'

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

          <Route path="user" element={<User />} />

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
