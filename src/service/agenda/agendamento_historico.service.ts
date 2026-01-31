import api from '@/lib/authService';
import {
    AgendamentoHistoricoRequest,
    AgendamentoHistoricoResponse,
    TipoAcao
} from "@/type/agenda/agendamento_historico.type";

export const agendamentoHistoricoService = {
    criar: async (data: AgendamentoHistoricoRequest): Promise<AgendamentoHistoricoResponse> => {
        const response = await api.post<AgendamentoHistoricoResponse>('/agendamentos-historico', data);
        return response.data;
    },

    buscarPorId: async (id: number): Promise<AgendamentoHistoricoResponse> => {
        const response = await api.get<AgendamentoHistoricoResponse>(`/agendamentos-historico/${id}`);
        return response.data;
    },

    listarTodos: async (): Promise<AgendamentoHistoricoResponse[]> => {
        const response = await api.get<AgendamentoHistoricoResponse[]>('/agendamentos-historico');
        return response.data;
    },

    listarPorAgendamento: async (agendamentoId: number): Promise<AgendamentoHistoricoResponse[]> => {
        const response = await api.get<AgendamentoHistoricoResponse[]>(
            `/agendamentos-historico/agendamento/${agendamentoId}`
        );
        return response.data;
    },

    listarPorAcao: async (acao: TipoAcao): Promise<AgendamentoHistoricoResponse[]> => {
        const response = await api.get<AgendamentoHistoricoResponse[]>(`/agendamentos-historico/acao/${acao}`);
        return response.data;
    },

    listarPorUsuario: async (usuario: string): Promise<AgendamentoHistoricoResponse[]> => {
        const response = await api.get<AgendamentoHistoricoResponse[]>(`/agendamentos-historico/usuario/${usuario}`);
        return response.data;
    },

    listarPorPeriodo: async (inicio: string, fim: string): Promise<AgendamentoHistoricoResponse[]> => {
        const response = await api.get<AgendamentoHistoricoResponse[]>('/agendamentos-historico/periodo', {
            params: { inicio, fim },
        });
        return response.data;
    },

    listarPorAgendamentoEPeriodo: async (
        agendamentoId: number,
        inicio: string,
        fim: string
    ): Promise<AgendamentoHistoricoResponse[]> => {
        const response = await api.get<AgendamentoHistoricoResponse[]>(
            `/agendamentos-historico/agendamento/${agendamentoId}/periodo`,
            {
                params: { inicio, fim },
            }
        );
        return response.data;
    },

    listarAcoesRecentes: async (limit: number = 50): Promise<AgendamentoHistoricoResponse[]> => {
        const response = await api.get<AgendamentoHistoricoResponse[]>('/agendamentos-historico/recentes', {
            params: { limit },
        });
        return response.data;
    },

    contarPorAcao: async (acao: TipoAcao): Promise<number> => {
        const response = await api.get<number>(`/agendamentos-historico/acao/${acao}/contar`);
        return response.data;
    },

    contarPorAgendamento: async (agendamentoId: number): Promise<number> => {
        const response = await api.get<number>(`/agendamentos-historico/agendamento/${agendamentoId}/contar`);
        return response.data;
    },
};