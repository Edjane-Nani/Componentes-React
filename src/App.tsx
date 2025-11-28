import Button from "./components/button/Button";
import icon from "../src/assets/do-utilizador.png";
import Card from "./components/Card";
import Navbar from "./components/Navbar";



function App() {
  return (
    <main>
      <Button text="Click-me" img={icon} />
      <Card title="World" img={icon} text="we wold" />
      <Navbar />
    </main>
  );
}

export default App;
