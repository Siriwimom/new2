import './App.css';
 
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import Bmi from'./Bmi.jsx';
import Hello from'./Hello.jsx';
import Home from'./Home.jsx';
import List from './List.jsx';
 
function App() {
  return (
    <>
    <BrowserRouter>
      <div>
        <h1>Welcome to my website</h1>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/bmi">Bmi Calculator</Link></li>
          <li><Link to="/hello">Hello</Link></li>
          <li><Link to="/hello?name=Ratchata&surname=Phadungphon">Hello Ratchata</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </div>
    <Routes>
        <Route path="/" element={<List/>}/>
        <Route path="/bmi" element={<Bmi/>}/>
        <Route path="/hello" element={<Hello/>}/>
        <Route path="/hello/:n" element={<Hello/>}/>
        <Route path="/hello/:n/:m" element={<Hello/>}/>
        <Route path="/about" element={<About/>}/>
    </Routes>
    </BrowserRouter>
    <h1>Footer</h1>
    </>
  );
}
 
export default App;
 