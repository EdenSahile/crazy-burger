import { useState } from "react";
import "./App.css";
import LoginPage from "./components/pages/login/LoginPage";
import { Routes, Route } from "react-router-dom";
import OrderPage from "./components/pages/orderPage/OrderPage";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/order/:id" element={<OrderPage />} />
      </Routes>
    </>
  );
}

export default App;
