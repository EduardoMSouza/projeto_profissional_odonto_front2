import api from '@/lib/authService';
import {FilaEsperaRequest, FilaEsperaResponse, PeriodoPreferencial, StatusFila} from "@/type/agenda/fila_espera.type";
import {TipoProcedimento} from "@/type/agenda/agendamento.type";

export const filaEsperaService = {
    criar: async (data: FilaEsperaRequest): Promise<FilaEsperaResponse> => {
        const response = await api.post<FilaEsperaResponse>('/fila-espera', data);
        return response.data;
    },

    atualizar: async (id: number, data: FilaEsperaRequest): Promise<FilaEsperaResponse> => {
        const response = await api.put<FilaEsperaResponse>(`/fila-espera/${id}`, data);
        return response.data;
    },

    buscarPorId: async (id: number): Promise<FilaEsperaResponse> => {
        const response = await api.get<FilaEsperaResponse>(`/fila-espera/${id}`);
        return response.data;
    },

    listarTodos: async (): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>('/fila-espera');
        return response.data;
    },

    listarPorStatus: async (status: StatusFila): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>(`/fila-espera/status/${status}`);
        return response.data;
    },

    listarFilasAtivas: async (): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>('/fila-espera/ativas');
        return response.data;
    },

    listarPorPaciente: async (pacienteId: number): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>(`/fila-espera/paciente/${pacienteId}`);
        return response.data;
    },

    listarPorDentista: async (dentistaId: number): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>(`/fila-espera/dentista/${dentistaId}`);
        return response.data;
    },

    listarPorTipoProcedimento: async (tipo: TipoProcedimento): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>(`/fila-espera/tipo-procedimento/${tipo}`);
        return response.data;
    },

    listarPorPeriodoPreferencial: async (periodo: PeriodoPreferencial): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>(`/fila-espera/periodo-preferencial/${periodo}`);
        return response.data;
    },

    listarPorDataPreferencial: async (data: string): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>(`/fila-espera/data-preferencial/${data}`);
        return response.data;
    },

    listarPendentesNotificacao: async (): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>('/fila-espera/pendentes-notificacao');
        return response.data;
    },

    listarExpiradas: async (): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>('/fila-espera/expiradas');
        return response.data;
    },

    listarCompativeis: async (dentistaId: number, data: string, horaInicio: string): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>('/fila-espera/compativeis', {
            params: { dentistaId, data, horaInicio },
        });
        return response.data;
    },

    buscarPorPacienteNome: async (nome: string): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>('/fila-espera/buscar/paciente', {
            params: { nome },
        });
        return response.data;
    },

    buscarPorDentistaNome: async (nome: string): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>('/fila-espera/buscar/dentista', {
            params: { nome },
        });
        return response.data;
    },

    listarPorPrioridadeMinima: async (prioridade: number): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>(`/fila-espera/prioridade-minima/${prioridade}`);
        return response.data;
    },

    listarComMultiplasTentativas: async (minTentativas: number): Promise<FilaEsperaResponse[]> => {
        const response = await api.get<FilaEsperaResponse[]>(`/fila-espera/multiplas-tentativas/${minTentativas}`);
        return response.data;
    },

    notificar: async (id: number): Promise<FilaEsperaResponse> => {
        const response = await api.put<FilaEsperaResponse>(`/fila-espera/${id}/notificar`);
        return response.data;
    },

    converterEmAgendamento: async (id: number, agendamentoId: number): Promise<FilaEsperaResponse> => {
        const response = await api.put<FilaEsperaResponse>(`/fila-espera/${id}/converter`, null, {
            params: { agendamentoId },
        });
        return response.data;
    },

    cancelar: async (id: number): Promise<FilaEsperaResponse> => {
        const response = await api.put<FilaEsperaResponse>(`/fila-espera/${id}/cancelar`);
        return response.data;
    },

    incrementarTentativaContato: async (id: number): Promise<FilaEsperaResponse> => {
        const response = await api.put<FilaEsperaResponse>(`/fila-espera/${id}/incrementar-tentativa`);
        return response.data;
    },

    expirarFilasAntigas: async (): Promise<void> => {
        await api.post('/fila-espera/expirar-antigas');
    },

    contarPorStatus: async (status: StatusFila): Promise<number> => {
        const response = await api.get<number>(`/fila-espera/status/${status}/contar`);
        return response.data;
    },

    contarPorPaciente: async (pacienteId: number): Promise<number> => {
        const response = await api.get<number>(`/fila-espera/paciente/${pacienteId}/contar`);
        return response.data;
    },

    contarFilasAtivas: async (): Promise<number> => {
        const response = await api.get<number>('/fila-espera/ativas/contar');
        return response.data;
    },

    deletar: async (id: number): Promise<void> => {
        await api.delete(`/fila-espera/${id}`);
    },
};