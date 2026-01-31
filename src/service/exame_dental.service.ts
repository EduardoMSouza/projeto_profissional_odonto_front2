import api from '@/lib/authService';
import { ExameDentalRequest, ExameDentalResponse } from '@/type/exame_dental.type';

export const exameDentalService = {
    criar: async (data: ExameDentalRequest): Promise<ExameDentalResponse> => {
        const response = await api.post<ExameDentalResponse>('/exames-dentais', data);
        return response.data;
    },

    atualizar: async (id: string, data: ExameDentalRequest): Promise<ExameDentalResponse> => {
        const response = await api.put<ExameDentalResponse>(`/exames-dentais/${id}`, data);
        return response.data;
    },

    buscarPorId: async (id: string): Promise<ExameDentalResponse> => {
        const response = await api.get<ExameDentalResponse>(`/exames-dentais/${id}`);
        return response.data;
    },

    listarTodos: async (): Promise<ExameDentalResponse[]> => {
        const response = await api.get<ExameDentalResponse[]>('/exames-dentais');
        return response.data;
    },

    listarPorPaciente: async (pacienteId: number): Promise<ExameDentalResponse[]> => {
        const response = await api.get<ExameDentalResponse[]>(`/exames-dentais/paciente/${pacienteId}`);
        return response.data;
    },

    listarPorPacienteOrdenado: async (pacienteId: number): Promise<ExameDentalResponse[]> => {
        const response = await api.get<ExameDentalResponse[]>(`/exames-dentais/paciente/${pacienteId}/ordenado`);
        return response.data;
    },

    listarPorPeriodo: async (dataInicio: string, dataFim: string): Promise<ExameDentalResponse[]> => {
        const response = await api.get<ExameDentalResponse[]>('/exames-dentais/periodo', {
            params: { dataInicio, dataFim },
        });
        return response.data;
    },

    listarPorPacienteEPeriodo: async (
        pacienteId: number,
        dataInicio: string,
        dataFim: string
    ): Promise<ExameDentalResponse[]> => {
        const response = await api.get<ExameDentalResponse[]>(`/exames-dentais/paciente/${pacienteId}/periodo`, {
            params: { dataInicio, dataFim },
        });
        return response.data;
    },

    buscarPorNomePaciente: async (nome: string): Promise<ExameDentalResponse[]> => {
        const response = await api.get<ExameDentalResponse[]>('/exames-dentais/buscar', {
            params: { nome },
        });
        return response.data;
    },

    contarPorPaciente: async (pacienteId: number): Promise<number> => {
        const response = await api.get<number>(`/exames-dentais/paciente/${pacienteId}/contar`);
        return response.data;
    },

    deletar: async (id: string): Promise<void> => {
        await api.delete(`/exames-dentais/${id}`);
    },
};