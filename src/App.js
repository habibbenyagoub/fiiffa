
import './App.css';
import Navbarr from "./components/navbarr"
import Teams from "./components/teams"
import Cards from "./components/cards"
import Slider from "./components/slider"
import Menu from "./components/menu"



function App() {
  return (
    <div className="body">
      <Navbarr/>
      <Teams/>
      <Slider/>
      <Menu/>
      <Cards /> 
    </div>
    
  );
}

export default App;
