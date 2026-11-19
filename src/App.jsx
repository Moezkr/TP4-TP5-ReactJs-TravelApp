import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './components/Home'
import Destinations from './components/Destinations'
import Details from './components/Details'
import About from './components/About'
import Contact from './components/Contact'
import initialDestinations from './data/initialDestinations'

function App() {
  const [destinations, setDestinations] = useState(initialDestinations)

  const handleAddDestination = (newDest) => {
    setDestinations([newDest, ...destinations])
  }

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100 bg-white">
        <Navigation />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/destinations"
              element={
                <Destinations
                  destinations={destinations}
                  onAddDestination={handleAddDestination}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/destinations/:id"
              element={<Details destinations={destinations} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
