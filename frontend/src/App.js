import React, { useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([
    { name: "DEMO", quantity: 2, price: 500 },
  ]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const addItem = () => {
    if (!name || !quantity || !price) return;
    setItems([...items, { name, quantity: parseInt(quantity), price: parseFloat(price) }]);
    setName("");
    setQuantity("");
    setPrice("");
  };

  return (
    <div className="app">
      <header>
        <h1>📦 InventoryHub</h1>
        <p>Manage your items easily and effectively</p>
      </header>

      <div className="card">
        <h2>Add New Item</h2>
        <div className="form">
          <input
            type="text"
            placeholder="Item Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <button onClick={addItem}>➕ Add Item</button>
        </div>
      </div>

      <div className="card">
        <h2>📋 Inventory List</h2>
        <ul className="list">
          {items.map((item, index) => (
            <li key={index}>
              <strong>{item.name}</strong> - {item.quantity} pcs - 💲{item.price}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
