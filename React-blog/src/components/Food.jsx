import React from 'react'
import Data from '../Data'

const Food = () => {

const Food = Data.filter((item)=>item.category==="Food");
  console.log(Food)
  return (
    <div>
      {Food.map((fooddata)=>(
        <>
        <h1>{fooddata.title}</h1>
        <img src={fooddata.image_url}  />
        </>
      ))}
    </div>
  )
}

export default Food