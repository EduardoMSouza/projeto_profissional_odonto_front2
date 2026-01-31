import api from '@/lib/authService';
import { PacienteRequest, PacienteResponse } from '@/type/paciente.type';

export const pacienteService = {
    criar: async (data: PacienteRequest): Promise<PacienteResponse> => {
        const response = await api.post<PacienteResponse>('/pacientes', data);
        return response.data;
    },

    atualizar: async (id: string, data: PacienteRequest): Promise<PacienteResponse> => {
        const response = await api.put<PacienteResponse>(`/pacientes/${id}`, data);
        return response.data;
    },

    buscarPorId: async (id: string): Promise<PacienteResponse> => {
        const response = await api.get<PacienteResponse>(`/pacientes/${id}`);
        return response.data;
    },

    listarTodos: async (): Promise<PacienteResponse[]> => {
        const response = await api.get<PacienteResponse[]>('/pacientes');
        return response.data;
    },

    buscarPorProntuario: async (prontuario: string): Promise<PacienteResponse> => {
        const response = await api.get<PacienteResponse>(`/pacientes/prontuario/${prontuario}`);
        return response.data;
    },

    buscarPorCpf: async (cpf: string): Promise<PacienteResponse> => {
        const response = await api.get<PacienteResponse>(`/pacientes/cpf/${cpf}`);
        return response.data;
    },

    buscarPorNome: async (nome: string): Promise<PacienteResponse[]> => {
        const response = await api.get<PacienteResponse[]>('/pacientes/buscar', {
            params: { nome },
        });
        return response.data;
    },

    buscarPorTelefone: async (telefone: string): Promise<PacienteResponse[]> => {
        const response = await api.get<PacienteResponse[]>(`/pacientes/telefone/${telefone}`);
        return response.data;
    },

    buscarPorConvenio: async (convenio: string): Promise<PacienteResponse[]> => {
        const response = await api.get<PacienteResponse[]>('/pacientes/convenio', {
            params: { convenio },
        });
        return response.data;
    },

    deletar: async (id: string): Promise<void> => {
        await api.delete(`/pacientes/${id}`);
    },
};