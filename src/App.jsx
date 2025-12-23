import { useState } from "react";
import "./App.css";
import Navbar from "./components/navbar";
import Manager from "./components/manager";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <Navbar />
      <div className="mb-20 min-h-[80vh]">
        <Manager />
      </div>
      <Footer />
    </>
  );
}

export default App;
