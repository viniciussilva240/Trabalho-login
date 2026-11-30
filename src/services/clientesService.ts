import api from './api';

export type Cliente = {
  id?: number;
  nome_completo: string;
  telefone: string;
  cpf_cnpj?: string;
  email?: string;
  rua?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cep?: string;
  cidade?: string;
  estado?: string;
  observacoes?: string;
  ativo?: number;
};

export const clientesService = {
  listar: () => api.get<{ value: Cliente[]; Count: number }>('/clientes'),

  buscarPorId: (id: number) => api.get<Cliente>(`/clientes/${id}`),

  criar: (dados: Omit<Cliente, 'id'>) => api.post<Cliente>('/clientes', dados),

  atualizar: (id: number, dados: Partial<Cliente>) =>
    api.put<Cliente>(`/clientes/${id}`, dados),

  deletar: (id: number) => api.delete(`/clientes/${id}`),
};
