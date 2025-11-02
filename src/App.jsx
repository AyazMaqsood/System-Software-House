import React from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Navbar from './Component/Navbar'
import Landingpage from './Component/Landingpage'
import Dynamiclines from './Component/Dynamiclines'
import Insights from './Component/Insights'
import Experience from './Component/Experience'


function App() {
  return (
    <>
      <Navbar/>
      <Landingpage/>
      <Dynamiclines/>
      <Insights/>
      <Experience/>
    </>
  )
}

export default App
