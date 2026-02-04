import type { Categoria } from '../../models/Categoria';
import { Link } from 'react-router-dom';

interface CardCategoriaProps {
  categoria: Categoria;
  onDelete: (id: number) => void;
}

export function CardCategoria({ categoria, onDelete }: CardCategoriaProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-green-700 mb-2">
            {categoria.nome}
          </h3>
          <p className="text-gray-600 mb-4">
            {categoria.descricao || 'Sem descrição'}
          </p>
          <p className="text-sm text-gray-500">
            ID: {categoria.id}
          </p>
        </div>
        
        <div className="flex flex-col gap-2">
          <Link
            to={`/categorias/editar/${categoria.id}`}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
          >
            Editar
          </Link>
          
          <button
            onClick={() => onDelete(categoria.id)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}