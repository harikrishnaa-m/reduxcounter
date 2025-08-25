import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Counter from "./pages/Counter";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Counter />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
