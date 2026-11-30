import api from './api';

export type Cliente = {
  id?: number;
  nome: string;
  telefone: string;
  cpfCnpj?: string;
  email?: string;
  rua?: string;
  numero?: string;
  bairro?: string;
  cep?: string;
  observacoes?: string;
};

export const clientesService = {
  listar: () => api.get<Cliente[]>('/clientes'),

  buscarPorId: (id: number) => api.get<Cliente>(`/clientes/${id}`),

  criar: (dados: Omit<Cliente, 'id'>) => api.post<Cliente>('/clientes', dados),

  atualizar: (id: number, dados: Partial<Cliente>) =>
    api.put<Cliente>(`/clientes/${id}`, dados),

  deletar: (id: number) => api.delete(`/clientes/${id}`),
};
