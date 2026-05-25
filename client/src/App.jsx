import { useState } from "react";
import axios from "axios";
import products from "./products";
import "./index.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const getRecommendation = async () => {
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/recommend`,
      {
        prompt: input,
      }
    );

    setResult(res.data.result);
  };

  return (
    <div className="container">
      <h1>AI Product Recommendation System</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="I want a phone/laptop under $500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={getRecommendation}>
          Get Recommendation
        </button>
      </div>

      <div className="products">
        {products.map((p, i) => (
          <div className="card" key={i}>
            <h3>{p.name}</h3>
            <p>{p.category}</p>
            <p>${p.price}</p>
          </div>
        ))}
      </div>

      <pre>{result}</pre>
    </div>
  );
}

export default App;