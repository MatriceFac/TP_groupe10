import { useState } from "react";
import Header from "./components/Public/Header/Header";
import Main from "./components/Public/Main/page1/Main";
import Menu from "./components/Public/Main/Menu";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RadialMenu from "./components/Public/Header/RadialMenu";

const App = () => {
  // 1.state
  const [isChecked, setIsChecked] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
    <BrowserRouter>
      <Header
        isChecked={isChecked}
        actionClick={setIsChecked}
        isModalOpen={isModalOpen}
        actionModal={setIsModalOpen}
      />
      <Main />
      <div className="p-4">
        <Routes>
          {/* <Route path="/" element={<App />} /> */}
          <Route path="/main" element={<Main />} />
          {/* <Route path="*" element={<h1>404 - Page non trouvée</h1>} /> */}
        </Routes>
      </div>
    </BrowserRouter>

    </>
  );
};

export default App;
// import { Route } from "lucide-react";
