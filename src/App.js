// import logo from './logo.svg';
import './App.css';
import Footer from './component/footer';
import NavBar from './component/navbar';
import Skills from './component/skils';
import Trips from './component/Trips';
import Welcom from './component/welcom';

function App() {
  return (
    <div className="App">
      
        <NavBar/>
      <Welcom />
      <Skills />
      <Trips />
      <Footer/>
     
    </div>
  );
}

export default App;
