import React from 'react'

const Random = () => {
// let value = 4561;  // Dynamic components
 let  number=Math.random()*100;

  return (
    <div>
      {/* <h2> Messages no:{value} i am gautam.</h2> */}
      {/* <p> Random number is {number}.</p> */}
      <h1> Random number is {Math.round(number)} </h1>

    </div>
  )
}
 
export default Random;
