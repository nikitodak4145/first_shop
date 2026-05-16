import { Routes, Route } from 'react-router-dom'
import MainPage from './pages/MainPage'
import Education from './pages/Education'
import Auth from './pages/Auth'
import ProductPage from './pages/ProductPage'
import AddProduct from './pages/AddProduct'

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<MainPage />} />
        <Route path='/edu' element={<Education />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/product/:id' element={<ProductPage />} />
        <Route path='/bin/:id' element={<ProductPage />} />
        <Route path='/add-product' element={<AddProduct />} />
      </Routes>
    </div>
  )
}

export default App