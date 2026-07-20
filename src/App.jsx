import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './Component/Login'
import Sigin from './Component/Sigin'
import Home from './Component/Home'
import Favourites from './Component/Favourites'
import Cart from './Component/Cart'
import Profile from './Component/Profile'
import Prodect from './Component/Prodect'
import View from './Component/View'
import Man from './Component/Man'
import Women from './Component/Women'
import Kids from './Component/Kids'
import Shore from './Component/Shore'
import Special from './Component/Special'
import Checkout from './Component/Checkout'
import { ShopProvider } from './Context/ShopContext'

function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signin" element={<Sigin />} />
          <Route path="/home" element={<Home />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path='/prodect/:id' element={<Prodect />} />
          <Route path='/view' element={<View />} />
          <Route path='/man' element={<Man />} />
          <Route path='/women' element={<Women />} />
          <Route path='/Kids' element={<Kids />} />
          <Route path='/Shore' element={<Shore />} />
          <Route path='/Special' element={<Special />} />
          <Route path='/checkout' element={<Checkout />} />
        </Routes>
      </BrowserRouter>
    </ShopProvider>
  )
}

export default App
