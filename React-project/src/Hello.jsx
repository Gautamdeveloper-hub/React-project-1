import React from 'react'

const Hello = () => {

  let myName= "Gautam"
  let greeting = "Good Morning"
  let value =3456;


  return (
    <div>
      <h1> {greeting} </h1>
      <h2> hey Messages no:{value}  i am {myName} and react js learning students.</h2>
      {/* <p> hey, I am {myName} and i reactly learning react js </p> */}
    </div>
  )
}

export default Hello;
