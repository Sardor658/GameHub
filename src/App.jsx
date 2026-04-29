import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TugOfWar from "./pages/TugOfWar";
import GravityShift from "./pages/GravityShift";
import MemoryMatch from "./pages/MemoryMatch";
import MathSprint from "./pages/MathSprint";
import OddOneOut from "./pages/OddOneOut";
import EndlessRunner from "./pages/EndlessRunner";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tug-of-war" element={<TugOfWar />} />
      <Route path="/gravity-shift" element={<GravityShift />} />
      <Route path="/memory-match" element={<MemoryMatch />} />
      <Route path="/math-sprint" element={<MathSprint />} />
      <Route path="/odd-one-out" element={<OddOneOut />} />
      <Route path="/endless-runner" element={<EndlessRunner />} />
    </Routes>
  );
}
