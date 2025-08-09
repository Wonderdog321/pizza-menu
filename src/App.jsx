import "./App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Menu from "./components/Menu.jsx";

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer startTime="10" endTime="22" />
    </div>
  );
}

export default App;
