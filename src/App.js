import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './component/navbar';
import Hero from './component/hero';
import Herro from './component/herro';
import News from './component/news';
import New from './component/new';
import Federal from './component/federal';
import Last from './component/last';
import Location from './component/location';
import Imagge from './component/imagge';
import Men from './component/men';
import Awan from './component/awan';
import Advanatge from './component/advanatge';
import Rank from './component/rank';
import Video from './component/hello';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              <Herro />
              <News />
              <Video />
              <Imagge />
              <Rank />
              <Men/>
              <Awan />
              <Advanatge/>
              <New />
              <Federal />
              <Location />
              <Last/>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
