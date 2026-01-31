import api from '@/lib/authService';
import {AgendamentoRequest, AgendamentoResponse, StatusAgendamento, TipoProcedimento} from "@/type/agendamento.type";

export const agendamentoService = {
    criar: async (data: AgendamentoRequest): Promise<AgendamentoResponse> => {
        const response = await api.post<AgendamentoResponse>('/agendamentos', data);
        return response.data;
    },

    atualizar: async (id: number, data: AgendamentoRequest): Promise<AgendamentoResponse> => {
        const response = await api.put<AgendamentoResponse>(`/agendamentos/${id}`, data);
        return response.data;
    },

    buscarPorId: async (id: number): Promise<AgendamentoResponse> => {
        const response = await api.get<AgendamentoResponse>(`/agendamentos/${id}`);
        return response.data;
    },

    listarTodos: async (): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>('/agendamentos');
        return response.data;
    },

    listarPorDentistaEData: async (dentistaId: number, data: string): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/dentista/${dentistaId}/data/${data}`);
        return response.data;
    },

    listarPorPacienteEData: async (pacienteId: number, data: string): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/paciente/${pacienteId}/data/${data}`);
        return response.data;
    },

    listarPorPeriodo: async (dataInicio: string, dataFim: string): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>('/agendamentos/periodo', {
            params: { dataInicio, dataFim },
        });
        return response.data;
    },

    listarPorDentistaEPeriodo: async (
        dentistaId: number,
        dataInicio: string,
        dataFim: string
    ): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/dentista/${dentistaId}/periodo`, {
            params: { dataInicio, dataFim },
        });
        return response.data;
    },

    listarPorPacienteEPeriodo: async (
        pacienteId: number,
        dataInicio: string,
        dataFim: string
    ): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/paciente/${pacienteId}/periodo`, {
            params: { dataInicio, dataFim },
        });
        return response.data;
    },

    listarPorStatus: async (status: StatusAgendamento): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/status/${status}`);
        return response.data;
    },

    listarPorDataEStatus: async (data: string, status: StatusAgendamento): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/data/${data}/status/${status}`);
        return response.data;
    },

    listarPorTipoProcedimento: async (tipo: TipoProcedimento): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/tipo-procedimento/${tipo}`);
        return response.data;
    },

    listarPendentesLembrete: async (data: string): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/pendentes-lembrete/${data}`);
        return response.data;
    },

    listarConsultasDoDia: async (data: string): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/consultas-dia/${data}`);
        return response.data;
    },

    buscarPorPacienteNome: async (nome: string): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>('/agendamentos/buscar/paciente', {
            params: { nome },
        });
        return response.data;
    },

    buscarPorDentistaNome: async (nome: string): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>('/agendamentos/buscar/dentista', {
            params: { nome },
        });
        return response.data;
    },

    listarProximosAgendamentosPaciente: async (pacienteId: number): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/paciente/${pacienteId}/proximos`);
        return response.data;
    },

    listarHistoricoAgendamentosPaciente: async (pacienteId: number): Promise<AgendamentoResponse[]> => {
        const response = await api.get<AgendamentoResponse[]>(`/agendamentos/paciente/${pacienteId}/historico`);
        return response.data;
    },

    confirmar: async (id: number): Promise<AgendamentoResponse> => {
        const response = await api.put<AgendamentoResponse>(`/agendamentos/${id}/confirmar`);
        return response.data;
    },

    iniciarAtendimento: async (id: number): Promise<AgendamentoResponse> => {
        const response = await api.put<AgendamentoResponse>(`/agendamentos/${id}/iniciar-atendimento`);
        return response.data;
    },

    concluir: async (id: number): Promise<AgendamentoResponse> => {
        const response = await api.put<AgendamentoResponse>(`/agendamentos/${id}/concluir`);
        return response.data;
    },

    cancelar: async (id: number, motivo: string): Promise<AgendamentoResponse> => {
        const response = await api.put<AgendamentoResponse>(`/agendamentos/${id}/cancelar`, null, {
            params: { motivo },
        });
        return response.data;
    },

    marcarFalta: async (id: number): Promise<AgendamentoResponse> => {
        const response = await api.put<AgendamentoResponse>(`/agendamentos/${id}/falta`);
        return response.data;
    },

    enviarLembrete: async (id: number): Promise<AgendamentoResponse> => {
        const response = await api.put<AgendamentoResponse>(`/agendamentos/${id}/enviar-lembrete`);
        return response.data;
    },

    contarAgendamentosDia: async (dentistaId: number, data: string): Promise<number> => {
        const response = await api.get<number>(`/agendamentos/dentista/${dentistaId}/data/${data}/contar`);
        return response.data;
    },

    contarPorPaciente: async (pacienteId: number): Promise<number> => {
        const response = await api.get<number>(`/agendamentos/paciente/${pacienteId}/contar`);
        return response.data;
    },

    contarPorStatus: async (status: StatusAgendamento): Promise<number> => {
        const response = await api.get<number>(`/agendamentos/status/${status}/contar`);
        return response.data;
    },

    deletar: async (id: number): Promise<void> => {
        await api.delete(`/agendamentos/${id}`);
    },
};