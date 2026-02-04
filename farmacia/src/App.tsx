import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./componentes/navbar/navbar"; 
import { Footer } from "./componentes/footer/Footer"; 
import { Home } from "./pages/home/Home"; 


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        {/* Conteúdo cresce e empurra o footer */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
