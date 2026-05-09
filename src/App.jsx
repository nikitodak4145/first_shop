import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import Welcome from './Welcome'
import MyComponent from './components/MyComponent'
import ProductCard from './components/blocks/ProductCard'
import ProductList from './components/blocks/ProductList'
import MainPage from './pages/MainPage'
import Education from './pages/Education'
import {Routes, Route} from 'react-router-dom'



function App() {


  return (

    <div>
      <Routes>
        <Route path='/' element={<Main/>}></Route>

      </Routes>


    </div>

  )
}

export default App
