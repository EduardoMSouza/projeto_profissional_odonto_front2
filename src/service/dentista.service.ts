import api from '@/lib/authService';
import { DentistaRequest, DentistaResponse } from '@/type/dentista.type';

export const dentistaService = {
    criar: async (data: DentistaRequest): Promise<DentistaResponse> => {
        const response = await api.post<DentistaResponse>('/dentistas', data);
        return response.data;
    },

    atualizar: async (id: number, data: DentistaRequest): Promise<DentistaResponse> => {
        const response = await api.put<DentistaResponse>(`/dentistas/${id}`, data);
        return response.data;
    },

    buscarPorId: async (id: number): Promise<DentistaResponse> => {
        const response = await api.get<DentistaResponse>(`/dentistas/${id}`);
        return response.data;
    },

    listarTodos: async (): Promise<DentistaResponse[]> => {
        const response = await api.get<DentistaResponse[]>('/dentistas');
        return response.data;
    },

    listarAtivos: async (): Promise<DentistaResponse[]> => {
        const response = await api.get<DentistaResponse[]>('/dentistas/ativos');
        return response.data;
    },

    buscarPorNome: async (nome: string): Promise<DentistaResponse[]> => {
        const response = await api.get<DentistaResponse[]>('/dentistas/buscar', {
            params: { nome },
        });
        return response.data;
    },

    buscarPorCro: async (cro: string): Promise<DentistaResponse> => {
        const response = await api.get<DentistaResponse>(`/dentistas/cro/${cro}`);
        return response.data;
    },

    buscarPorCpf: async (cpf: string): Promise<DentistaResponse> => {
        const response = await api.get<DentistaResponse>(`/dentistas/cpf/${cpf}`);
        return response.data;
    },

    buscarPorEspecialidade: async (especialidade: string): Promise<DentistaResponse[]> => {
        const response = await api.get<DentistaResponse[]>('/dentistas/especialidade', {
            params: { especialidade },
        });
        return response.data;
    },

    inativar: async (id: number): Promise<void> => {
        await api.patch(`/dentistas/${id}/inativar`);
    },

    ativar: async (id: number): Promise<void> => {
        await api.patch(`/dentistas/${id}/ativar`);
    },

    deletar: async (id: number): Promise<void> => {
        await api.delete(`/dentistas/${id}`);
    },

    contar: async (): Promise<number> => {
        const response = await api.get<number>('/dentistas/contar');
        return response.data;
    },

    contarAtivos: async (): Promise<number> => {
        const response = await api.get<number>('/dentistas/contar/ativos');
        return response.data;
    },
};