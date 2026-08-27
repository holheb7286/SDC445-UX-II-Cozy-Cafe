import React, { useState } from "react";
import "./App.css";

function App() {
  const [order, setOrder] = useState(0);

  const menuItems = [
    {
      name: "Honey Latte",
      description: "A warm latte sweetened with local honey.",
      price: "$4.25",
      emoji: "🍯",
    },
    {
      name: "Strawberry Tea",
      description: "Sweet strawberry tea served over ice.",
      price: "$3.75",
      emoji: "🍓",
    },
    {
      name: "Green Tea",
      description: "A calming cup of lightly brewed green tea.",
      price: "$3.50",
      emoji: "🍵",
    },
    {
      name: "Fresh Cookie",
      description: "A soft, buttery cookie baked this morning.",
      price: "$2.00",
      emoji: "🍪",
    },
  ];

  return (
    <div className="cafe">
      <header className="cafe-header">
        <div>
          <p className="eyebrow">WELCOME TO</p>
          <h1>The Cozy Cup ☕</h1>
          <p className="subtitle">
            A little café for warm drinks and slow afternoons.
          </p>
        </div>

        <div className="order-count">
          🛍️ Your order: <strong>{order}</strong>
        </div>
      </header>

      <main>
        <h2>Today's Menu</h2>

        <div className="menu">
          {menuItems.map((item) => (
            <article className="menu-card" key={item.name}>
              <div className="menu-icon">{item.emoji}</div>

              <div className="menu-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>

              <div className="menu-action">
                <span>{item.price}</span>
                <button onClick={() => setOrder(order + 1)}>
                  Add to Order
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer>
        <p>Made with ☕ and a little bit of love.</p>
      </footer>
    </div>
  );
}

export default App;