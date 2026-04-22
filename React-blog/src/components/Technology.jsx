import React from 'react'
import Data from '../Data'

const Technology = () => {
  return (
    <div>
      {Technology.map((technologydata)=>(
        <>
        <h1>{technologydata.title}</h1>
        <img src={technologydata.image_url}  />
        </>
      ))}

    </div>
  )
}

export default Technology