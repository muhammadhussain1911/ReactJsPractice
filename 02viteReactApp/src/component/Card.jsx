import React from 'react'

const Card = (props) => {
  console.log(props);
  
  return (
    <div>{props.name} {props.age}</div>
  )
}

export default Card