import api from '@/lib/authService';
import {EvolucaoTratamentoRequest, EvolucaoTratamentoResponse} from "@/type/evolucao_tratamento.type";

export const evolucaoTratamentoService = {
    criar: async (data: EvolucaoTratamentoRequest): Promise<EvolucaoTratamentoResponse> => {
        const response = await api.post<EvolucaoTratamentoResponse>('/evolucoes-tratamento', data);
        return response.data;
    },

    atualizar: async (id: string, data: EvolucaoTratamentoRequest): Promise<EvolucaoTratamentoResponse> => {
        const response = await api.put<EvolucaoTratamentoResponse>(`/evolucoes-tratamento/${id}`, data);
        return response.data;
    },

    buscarPorId: async (id: string): Promise<EvolucaoTratamentoResponse> => {
        const response = await api.get<EvolucaoTratamentoResponse>(`/evolucoes-tratamento/${id}`);
        return response.data;
    },

    listarTodos: async (): Promise<EvolucaoTratamentoResponse[]> => {
        const response = await api.get<EvolucaoTratamentoResponse[]>('/evolucoes-tratamento');
        return response.data;
    },

    listarPorPaciente: async (pacienteId: number): Promise<EvolucaoTratamentoResponse[]> => {
        const response = await api.get<EvolucaoTratamentoResponse[]>(`/evolucoes-tratamento/paciente/${pacienteId}`);
        return response.data;
    },

    listarPorPacienteOrdenado: async (pacienteId: number): Promise<EvolucaoTratamentoResponse[]> => {
        const response = await api.get<EvolucaoTratamentoResponse[]>(
            `/evolucoes-tratamento/paciente/${pacienteId}/ordenado`
        );
        return response.data;
    },

    listarPorPeriodo: async (dataInicio: string, dataFim: string): Promise<EvolucaoTratamentoResponse[]> => {
        const response = await api.get<EvolucaoTratamentoResponse[]>('/evolucoes-tratamento/periodo', {
            params: { dataInicio, dataFim },
        });
        return response.data;
    },

    listarPorPacienteEPeriodo: async (
        pacienteId: number,
        dataInicio: string,
        dataFim: string
    ): Promise<EvolucaoTratamentoResponse[]> => {
        const response = await api.get<EvolucaoTratamentoResponse[]>(
            `/evolucoes-tratamento/paciente/${pacienteId}/periodo`,
            {
                params: { dataInicio, dataFim },
            }
        );
        return response.data;
    },

    buscarPorNomePaciente: async (nome: string): Promise<EvolucaoTratamentoResponse[]> => {
        const response = await api.get<EvolucaoTratamentoResponse[]>('/evolucoes-tratamento/buscar', {
            params: { nome },
        });
        return response.data;
    },

    buscarPorPacienteEData: async (
        pacienteId: number,
        data: string
    ): Promise<EvolucaoTratamentoResponse[]> => {
        const response = await api.get<EvolucaoTratamentoResponse[]>(
            `/evolucoes-tratamento/paciente/${pacienteId}/data`,
            {
                params: { data },
            }
        );
        return response.data;
    },

    contarPorPaciente: async (pacienteId: number): Promise<number> => {
        const response = await api.get<number>(`/evolucoes-tratamento/paciente/${pacienteId}/contar`);
        return response.data;
    },

    deletar: async (id: string): Promise<void> => {
        await api.delete(`/evolucoes-tratamento/${id}`);
    },
};