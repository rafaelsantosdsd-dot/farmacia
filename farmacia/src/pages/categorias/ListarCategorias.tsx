import { useEffect, useState } from 'react';
import type { Categoria } from '../../models/Categoria';
import { categoriaService } from '../../services/CategoriaService';
import { CardCategoria } from '../../componentes/categorias/CardCategoria'; 
import { Link } from 'react-router-dom';

export function ListarCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategorias = async () => {
    try {
      setLoading(true);
      const data = await categoriaService.listar();
      setCategorias(data);
    } catch (err) {
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategorias();
  }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir esta categoria?')) {
      try {
        await categoriaService.deletar(id);
        setCategorias(categorias.filter(cat => cat.id !== id));
        alert('Categoria excluída com sucesso!');
      } catch (err) {
        alert('Erro ao excluir categoria. Tente novamente.');
        console.error(err);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-green-700">
            Categorias de Produtos
          </h1>
          <Link
            to="/categorias/cadastrar"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded font-medium transition-colors"
          >
            Nova Categoria
          </Link>
        </div>

        {categorias.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-4">
              Nenhuma categoria cadastrada.
            </p>
            <Link
              to="/categorias/cadastrar"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Cadastre a primeira categoria
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categorias.map((categoria) => (
              <CardCategoria
                key={categoria.id}
                categoria={categoria}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="text-gray-600 hover:text-green-600 font-medium"
          >
            ← Voltar para Home
          </Link>
        </div>
      </div>
    </div>
  );
}