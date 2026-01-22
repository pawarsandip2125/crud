import logo from './logo.svg';
import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'
import Navbar from './Component/Navbar.js';
import Home from './Component/Home.js';

function App() {
  return (
    <>
    <Navbar/>
    <Home/>

    </>
  );
}

export default App;
