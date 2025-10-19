import React from 'react'

const Props = (props) => {
  return (
    <div className='card'>
        <h1>{props.title}</h1>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWt6ov-vUeRpC0dG0ViBi9CtELLRHN2Ltuew&s" alt={props.title} />
        <p>{props.desc}</p>
    </div>
  )
}

export default Props