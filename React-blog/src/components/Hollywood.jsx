import React from 'react'
import Data from '../Data'

const Hollywood = () => {

  const Hollywood = Data.filter((item)=>item.category==="Hollywood");
  console.log(Hollywood)
  return (
    <div>
      {Hollywood.map((hollywooddata)=>(
        <>
        <h1>{hollywooddata.title}</h1>
        <img src={hollywooddata.image_url}  />
        </>
      ))}

    </div>
  )
}

export default Hollywood