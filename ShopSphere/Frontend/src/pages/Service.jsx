import React from 'react'

const Service = () => {
  const message = ['java','c']
  return (
    <>
      <h1>Service</h1>
    <div>
      {message.map(n=>(
       <p>{n}</p>
      ))}
      </div>
      </>
  )
}

export default Service