import './App.css';
import Navbar from './component/navbar/Navbar';
import {Routes ,Route, Navigate  } from 'react-router-dom';
import Home from './pages/home/Home';
import Shop from './pages/shop/Shop';
import About from './pages/about/About';


function App() {
  return (
    <div className="App">
      <Navbar />

      <Routes>
            <Route path='/' element={<Navigate to="/home" />} />
            <Route path='home' element={<Home />} />
            <Route path='shop' element={<Shop />} />
            <Route path='about' element={<About />} />
      
      </Routes>
      
    </div>
  );
}

export default App;
