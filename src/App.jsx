import './App.css'

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar.jsx"
import NewMen from "./Components/Men/Men.jsx"
import Women from "./Components/Women/Women.jsx"
import Card from "./Components/Card/Card.jsx"
import Pd from "./Components/Men/Pd.jsx"
import Wpd from "./Components/Women/Wpd.jsx"

function App() {

  return (
    <>
      <Router>
        <Navbar />


        <Routes>
          <Route path='/' element={<NewMen />} />
          <Route path="/newmen/:id" element={<Pd />} />
          <Route path='/women' element={<Women />} />
          <Route path="/women/:id" element={<Wpd />} />
          <Route path='/card' element={<Card />} />
        </Routes>

      </Router>
    </>
  )

}

export default App
