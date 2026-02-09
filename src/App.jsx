
import Header from './Header'
import Sections from './Sections'
import Footer from './Footer'
import About from './About'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Menu from './Menu'
import Booking from '../Booking'
import Testimonial from './Testimonial'
import Contact from './Contact'

function App() {

  return (
    <>

      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Sections />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/menu" element={<Menu />}></Route>
          <Route path="/booking" element={<Booking />}></Route>
          <Route path="/testimonial" element={<Testimonial />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
