import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";  //Routing
import Home from "./components/Home";
import Learn from "./components/States";
import About from "./components/About";
import Quiz from "./components/Quiz";

const quizData = [
  { state: "Karnataka", capital: "Bengaluru" },
  { state: "Maharashtra", capital: "Mumbai" },
  { state: "West Bengal", capital: "Kolkata" },
];

const App = () => {   //Functional componenets
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/about" element={<About />} />

        <Route path="/quiz" element={<Quiz questions={quizData} />} />  // Passing quiz data as props
      </Routes>
    </Router>
  );
};

export default App;
