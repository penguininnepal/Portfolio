import {BrowserRouter, Routes, Route} from "react-router-dom";
import LandingPage from "./components/LandingPage";

const App = () => {
    return (
      <div className="text-white w-full min-h-screen">
        <BrowserRouter>
            <Routes>
              <Route path='/' element={<LandingPage />} />
            </Routes>
        </BrowserRouter>
      </div>
    );
};

export default App;