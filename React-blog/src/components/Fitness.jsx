import React from 'react'
import Data from '../Data'

const Fitness = () => {

  const Fitness = Data.filter((item)=>item.category==="Fitness");
    console.log(Fitness)
  return (
    <div>
      {Fitness.map((fitnessdata)=>(
        <>
        <h1>{fitnessdata.title}</h1>
        <img src={fitnessdata.image_url}  />
        </>
      ))}
    </div>
  )
}

export default Fitness