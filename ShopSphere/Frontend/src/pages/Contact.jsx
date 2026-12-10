import NameContext from '../Hooks/NameContext'
import React,{useContext} from 'react'

const Contact = () => {
  const {name} = useContext(NameContext)
  return (
    <div>
      Name : {name};
    </div>
  )
}

export default Contact