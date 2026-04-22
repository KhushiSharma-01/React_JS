import React from 'react'
import Data from '../Data'

const Home = () => {

  const Home = Data.filter((item)=>item.category==="Home");
  console.log(Home)
  return (
    <div>
      {Home.map((homedata)=>(
        <>
        <h1>{homedata.title}</h1>
        <img src={homedata.image_url}  />
        </>
      ))}
    </div>
  )
}

export default Home