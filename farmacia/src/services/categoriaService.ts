import type { Categoria } from '../models/Categoria';

// Dados mock para desenvolvimento
let categoriasMock: Categoria[] = [
  { id: 1, nome: 'Medicamentos', descricao: 'Remédios e medicamentos em geral' },
  { id: 2, nome: 'Higiene Pessoal', descricao: 'Produtos de higiene e cuidados pessoais' },
  { id: 3, nome: 'Vitaminas', descricao: 'Suplementos vitamínicos e minerais' },
  { id: 4, nome: 'Beleza', descricao: 'Produtos de beleza e cuidados com a pele' },
  { id: 5, nome: 'Maternidade', descricao: 'Produtos para gestantes e bebês' },
  { id: 6, nome: 'Primeiros Socorros', descricao: 'Itens para primeiros socorros e curativos' },
];

// Simula delay de rede
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const categoriaService = {
  // LISTAR todas as categorias
  async listar(): Promise<Categoria[]> {
    await delay(300);
    return [...categoriasMock];
  },

  // BUSCAR categoria por ID
  async buscarPorId(id: number): Promise<Categoria> {
    await delay(200);
    const categoria = categoriasMock.find(cat => cat.id === id);
    if (!categoria) {
      throw new Error(`Categoria com ID ${id} não encontrada`);
    }
    return { ...categoria };
  },

  // CADASTRAR nova categoria
  async cadastrar(categoria: Omit<Categoria, 'id'>): Promise<Categoria> {
    await delay(300);
    const novaCategoria: Categoria = {
      ...categoria,
      id: categoriasMock.length > 0 ? Math.max(...categoriasMock.map(c => c.id)) + 1 : 1,
    };
    categoriasMock.push(novaCategoria);
    return { ...novaCategoria };
  },

  // ATUALIZAR categoria
  async atualizar(id: number, categoria: Partial<Categoria>): Promise<Categoria> {
    await delay(300);
    const index = categoriasMock.findIndex(cat => cat.id === id);
    if (index === -1) {
      throw new Error(`Categoria com ID ${id} não encontrada`);
    }
    
    categoriasMock[index] = { ...categoriasMock[index], ...categoria };
    return { ...categoriasMock[index] };
  },

  // DELETAR categoria
  async deletar(id: number): Promise<void> {
    await delay(200);
    const index = categoriasMock.findIndex(cat => cat.id === id);
    if (index === -1) {
      throw new Error(`Categoria com ID ${id} não encontrada`);
    }
    
    categoriasMock.splice(index, 1);
  },
};