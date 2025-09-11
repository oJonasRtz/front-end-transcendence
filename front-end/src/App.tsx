import { std } from "./types"; // arquivo onde você definiu std
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Login } from "./pages/login";
import { SignUp } from "./pages/signUp";
import { Home } from "./pages/home";
import { themeContext } from "./context/theme";
import { Header } from "./components/header";
import { Footer } from "./components/footer";

function App() {
  return (
    <themeContext.Provider value={std}>
      <div
        className={`${std.bgColour} flex flex-col min-h-screen relative`}
        style={{
          backgroundImage: "url('./src/assets/background_desktop.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Header>
          <Footer>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/sign-up" element={<SignUp />} />
                <Route path="/home" element={<Home />} />
              </Routes>
            </BrowserRouter>
          </Footer>
        </Header>
      </div>
    </themeContext.Provider>
  );
}

export default App;
