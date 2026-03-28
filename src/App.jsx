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



function App() {


  return (
    <div>
    <MainPage />
    <Education />
    </div>

  )
}

export default App
