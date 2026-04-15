import React from 'react'
import Child from './child'

const Parent = () => {
    const fullName = "Khushi";
    function Alert(){
        alert("Button clicked")
    }
    return (
        <>
        <div>Parent</div>
        <h1> Rendered in parent component:{fullName}</h1>
        <Child name={fullName} alert={Alert}/>
        </>
    )
}
export default Parent