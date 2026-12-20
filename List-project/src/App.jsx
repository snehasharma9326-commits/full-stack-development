import React, { useState } from 'react'

const App = () => {

const [num, setNum] = useState(0)
console.log(num);


  return (
    <div style={{display :'flex'}}>
      <button
        onClick={()=>{
          setNum(num-1)
        }}
      >-</button>
      <h1>{num}</h1>
      <button
        onClick={()=>{
          setNum(num+1)
        }}
        >+</button>
    </div>
   
  )
}

export default App