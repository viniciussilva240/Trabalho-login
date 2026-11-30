import api from './api';

export type Tecnico = {
  id?: number;
  nome: string;
};

export const tecnicosService = {
  listar: () => api.get<Tecnico[]>('/tecnicos'),

  buscarPorId: (id: number) => api.get<Tecnico>(`/tecnicos/${id}`),

  criar: (dados: Omit<Tecnico, 'id'>) => api.post<Tecnico>('/tecnicos', dados),

  atualizar: (id: number, dados: Partial<Tecnico>) =>
    api.put<Tecnico>(`/tecnicos/${id}`, dados),

  deletar: (id: number) => api.delete(`/tecnicos/${id}`),
};
