import React from 'react'

const User1 = (props) => {
  return (
    <div>
      <h1>User Card</h1>
      <div>Name:{props.name}</div>
      <div>Age:{props.age}</div>
    </div>
  )
}

export default User1
