import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import './styles.css'
function App() {
  return (
    <div className="app">
      <Navbar/>
      <Header/>
      <Dashboard />
      <Footer/>
    </div>
  );
}

export default App;
