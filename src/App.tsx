import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import BootScreen from "./components/BootScreen";

const App = () => {
  const [videoFinished, setVideoFinished] = useState(false);

  return (
    <div className="relative">
      {!videoFinished && <BootScreen onComplete={() => setVideoFinished(true)} />}

      <div
        className={`transition-opacity duration-1000 ${
          videoFinished ? "opacity-100" : "opacity-0"
        }`}
      >
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
};

export default App;