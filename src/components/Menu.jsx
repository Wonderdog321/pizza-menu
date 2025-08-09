import pizzaData from "../data.js";
import Pizza from "./Pizza";
import "./Menu.css";

function Menu() {
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      <ul className="pizzas">
        {pizzaData.map((pizzaObj, index) => (
          <Pizza key={index} {...pizzaObj} />
        ))}
      </ul>
    </main>
  );
}

export default Menu;
