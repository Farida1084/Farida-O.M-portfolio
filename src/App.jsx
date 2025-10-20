/* import { useState } from 'react' */
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar';
import Footer from "./components/Footer"
import Home from "./routes/Home";
import About from './routes/About';
import Projects from './routes/Projects';
import Contact from './routes/Contact';



function App() {
  /* const [count, setCount] = useState(0) */
  return (
    <>
    <div className='min-h-screen flex flex-col bg-transparent'>
      <NavBar/>
      <div className='pt-16 flex-grow'>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/projects' element={<Projects/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      </div>
      <Footer />
      </div>
     
    </>
  );
}

export default App;
