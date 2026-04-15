import React from 'react'

const IfElseComp = () => {
        const isLoggedIn = true;
  return (
    <div>
        {isLoggedIn ? "Welcome User" : "Please login."}
    </div>
  )
}
export default IfElseComp