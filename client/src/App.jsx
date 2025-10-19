import React, { useState } from "react";
import "./App.css";
import axios from 'axios';

const App = () => {
  const [amount, setAmount] = useState(100); // in rupees

  const BACK_END_URL = import.meta.env.VITE_BACKEND_URL

  const createOrder = async () => {
    try {
      const amountInPaisa = amount * 100; // convert to paisa here
      const res = await axios.post(`${BACK_END_URL}/create-order`, {
        amount: amountInPaisa
      });

      window.location.href = res.data.checkoutPageUrl;

    } catch (error) {
      console.log(error);
      alert("Error on create Order");
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2>CheckOut</h2>

        <div className="input-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>

        <button className="pay-button" onClick={createOrder}>
          Pay ₹{amount || "0"}
        </button>

      </div>
    </div>
  );
};

export default App;
