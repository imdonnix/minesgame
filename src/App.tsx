import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Welcome from "./components/Welcome";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/welcome/:name" element={<Welcome />} />
      </Routes>
    </Router>
  );
};

export default App;
