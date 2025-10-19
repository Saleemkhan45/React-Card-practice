import React from 'react'
import Props from './Props.jsx'
import './App.css'

const App = () => {
  return (
    <div className='container'>
     <Props title="Nike"  desc="Beautiful shoes and comfortable feel."/>
      <Props title="adidas"  desc="Lorem ipsum dolor."/>
       <Props title="Puma"  desc="Trendy and comfortable sneakers for everyday style.."/>
        <Props title="Sport shoes"  desc="Lorem ipsum dolor."/>

    </div>
  )
}

export default App