import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./componentes/navbar/Navbar";  
import { Footer } from "./componentes/footer/Footer"; 
import { Home } from "./pages/home/Home";
import { ListarCategorias } from "./pages/categorias/ListarCategorias";
import { FormCategoria } from "./componentes/categorias/FormCategoria"; 

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categorias" element={<ListarCategorias />} />
            <Route path="/categorias/cadastrar" element={<FormCategoria />} />
            <Route path="/categorias/editar/:id" element={<FormCategoria isEdit />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;