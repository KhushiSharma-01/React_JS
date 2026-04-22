import React from 'react'
import Data from '../Data'

const Bollywood = () => {

  const Bollywood = Data.filter((item)=>item.category==="Bollywood");
  console.log(Bollywood)
  return (
    <div>
      {Bollywoood.map((bollydata)=>(
        <>
        <h1>{bollydata.title}</h1>
        <img src={bollydata.image_url}  />
        </>
      ))}
    </div>
  )
}

export default Bollywood