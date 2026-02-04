import { useState, useEffect } from 'react';
import type { Categoria } from '../../models/Categoria';
import { categoriaService } from '../../services/CategoriaService';
import { useParams, useNavigate, Link } from 'react-router-dom';

interface FormCategoriaProps {
  isEdit?: boolean;
}

export function FormCategoria({ isEdit = false }: FormCategoriaProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<Omit<Categoria, 'id'>>({
    nome: '',
    descricao: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && id) {
      fetchCategoria();
    }
  }, [isEdit, id]);

  const fetchCategoria = async () => {
    try {
      setLoading(true);
      const categoria = await categoriaService.buscarPorId(parseInt(id!));
      setFormData({
        nome: categoria.nome,
        descricao: categoria.descricao,
      });
    } catch (err) {
      setError('Erro ao carregar categoria.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isEdit && id) {
        await categoriaService.atualizar(parseInt(id), formData);
        alert('Categoria atualizada com sucesso!');
      } else {
        await categoriaService.cadastrar(formData);
        alert('Categoria cadastrada com sucesso!');
      }
      navigate('/categorias');
    } catch (err) {
      setError(`Erro ao ${isEdit ? 'atualizar' : 'cadastrar'} categoria. Tente novamente.`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-6">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-green-700 mb-6">
            {isEdit ? 'Editar Categoria' : 'Cadastrar Nova Categoria'}
          </h1>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                Nome da Categoria *
              </label>
              <input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Digite o nome da categoria"
              />
            </div>

            <div>
              <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 mb-2">
                Descrição
              </label>
              <textarea
                id="descricao"
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Digite uma descrição para a categoria (opcional)"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processando...' : isEdit ? 'Atualizar' : 'Cadastrar'}
              </button>
              
              <button
                type="button"
                onClick={() => navigate('/categorias')}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-3 px-4 rounded transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <Link
              to="/categorias"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              ← Voltar para Lista de Categorias
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}