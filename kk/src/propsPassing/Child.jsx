import React from 'react'
const Child = ({name,alert}) => {
    return (
        <>
            <div>child: {name}</div>
            <button onClick={alert}>Click me</button>
        </>
    )
}

export default Child;