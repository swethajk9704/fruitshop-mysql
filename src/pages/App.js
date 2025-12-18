import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [fruits, setFruits] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/fruits")
      .then(res => setFruits(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>🍎 Fruit Shop</h1>
      <ul>
        {fruits.map(fruit => (
          <li key={fruit.id}>
            {fruit.name} - ₹{fruit.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
