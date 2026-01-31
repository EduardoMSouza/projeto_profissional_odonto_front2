'use client';

import { useState, useEffect } from 'react';
import {AgendamentoRequest, AgendamentoResponse, StatusAgendamento, TipoProcedimento} from "@/type/agendamento.type";
import {agendamentoService} from "@/service/agendamento.service";

export function useAgendamentos() {
    const [agendamentos, setAgendamentos] = useState<AgendamentoResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchAgendamentos = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoService.listarTodos();
            setAgendamentos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar agendamentos');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAgendamentos();
    }, []);

    return { agendamentos, loading, error, refetch: fetchAgendamentos };
}

export function useAgendamento(id: number | null) {
    const [agendamento, setAgendamento] = useState<AgendamentoResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setAgendamento(null);
            return;
        }

        const fetchAgendamento = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await agendamentoService.buscarPorId(id);
                setAgendamento(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar agendamento');
            } finally {
                setLoading(false);
            }
        };

        fetchAgendamento();
    }, [id]);

    return { agendamento, loading, error };
}

export function useAgendamentosConsultasDoDia(data: string | null) {
    const [agendamentos, setAgendamentos] = useState<AgendamentoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!data) {
            setAgendamentos([]);
            return;
        }

        const fetchAgendamentos = async () => {
            try {
                setLoading(true);
                setError(null);
                const result = await agendamentoService.listarConsultasDoDia(data);
                setAgendamentos(result);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar consultas do dia');
            } finally {
                setLoading(false);
            }
        };

        fetchAgendamentos();
    }, [data]);

    return { agendamentos, loading, error };
}

export function useAgendamentoActions() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const criar = async (data: AgendamentoRequest): Promise<AgendamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await agendamentoService.criar(data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao criar agendamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const atualizar = async (id: number, data: AgendamentoRequest): Promise<AgendamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await agendamentoService.atualizar(id, data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao atualizar agendamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const confirmar = async (id: number): Promise<AgendamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await agendamentoService.confirmar(id);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao confirmar agendamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const iniciarAtendimento = async (id: number): Promise<AgendamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await agendamentoService.iniciarAtendimento(id);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao iniciar atendimento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const concluir = async (id: number): Promise<AgendamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await agendamentoService.concluir(id);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao concluir agendamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const cancelar = async (id: number, motivo: string): Promise<AgendamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await agendamentoService.cancelar(id, motivo);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao cancelar agendamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const marcarFalta = async (id: number): Promise<AgendamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await agendamentoService.marcarFalta(id);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao marcar falta';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const enviarLembrete = async (id: number): Promise<AgendamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await agendamentoService.enviarLembrete(id);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao enviar lembrete';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const deletar = async (id: number): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            await agendamentoService.deletar(id);
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao deletar agendamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    return {
        criar,
        atualizar,
        confirmar,
        iniciarAtendimento,
        concluir,
        cancelar,
        marcarFalta,
        enviarLembrete,
        deletar,
        loading,
        error,
    };
}

export function useAgendamentosPorDentista(dentistaId: number | null, data: string | null) {
    const [agendamentos, setAgendamentos] = useState<AgendamentoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!dentistaId || !data) {
            setAgendamentos([]);
            return;
        }

        const fetchAgendamentos = async () => {
            try {
                setLoading(true);
                setError(null);
                const result = await agendamentoService.listarPorDentistaEData(dentistaId, data);
                setAgendamentos(result);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar agendamentos');
            } finally {
                setLoading(false);
            }
        };

        fetchAgendamentos();
    }, [dentistaId, data]);

    return { agendamentos, loading, error };
}

export function useAgendamentosPorPaciente(pacienteId: number | null) {
    const [agendamentos, setAgendamentos] = useState<AgendamentoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!pacienteId) {
            setAgendamentos([]);
            return;
        }

        const fetchAgendamentos = async () => {
            try {
                setLoading(true);
                setError(null);
                const result = await agendamentoService.listarProximosAgendamentosPaciente(pacienteId);
                setAgendamentos(result);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar agendamentos');
            } finally {
                setLoading(false);
            }
        };

        fetchAgendamentos();
    }, [pacienteId]);

    return { agendamentos, loading, error };
}

export function useAgendamentosSearch() {
    const [agendamentos, setAgendamentos] = useState<AgendamentoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const buscarPorPacienteNome = async (nome: string) => {
        if (!nome.trim()) {
            setAgendamentos([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoService.buscarPorPacienteNome(nome);
            setAgendamentos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar agendamentos');
            setAgendamentos([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorDentistaNome = async (nome: string) => {
        if (!nome.trim()) {
            setAgendamentos([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoService.buscarPorDentistaNome(nome);
            setAgendamentos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar agendamentos');
            setAgendamentos([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorStatus = async (status: StatusAgendamento) => {
        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoService.listarPorStatus(status);
            setAgendamentos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar agendamentos');
            setAgendamentos([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorTipoProcedimento = async (tipo: TipoProcedimento) => {
        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoService.listarPorTipoProcedimento(tipo);
            setAgendamentos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar agendamentos');
            setAgendamentos([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorPeriodo = async (dataInicio: string, dataFim: string) => {
        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoService.listarPorPeriodo(dataInicio, dataFim);
            setAgendamentos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar agendamentos');
            setAgendamentos([]);
        } finally {
            setLoading(false);
        }
    };

    const limpar = () => {
        setAgendamentos([]);
        setError(null);
    };

    return {
        agendamentos,
        loading,
        error,
        buscarPorPacienteNome,
        buscarPorDentistaNome,
        buscarPorStatus,
        buscarPorTipoProcedimento,
        buscarPorPeriodo,
        limpar,
    };
}

export function useAgendamentosStats() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const contarPorPaciente = async (pacienteId: number): Promise<number> => {
        try {
            setLoading(true);
            setError(null);
            return await agendamentoService.contarPorPaciente(pacienteId);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao contar agendamentos');
            return 0;
        } finally {
            setLoading(false);
        }
    };

    const contarPorStatus = async (status: StatusAgendamento): Promise<number> => {
        try {
            setLoading(true);
            setError(null);
            return await agendamentoService.contarPorStatus(status);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao contar agendamentos');
            return 0;
        } finally {
            setLoading(false);
        }
    };

    const contarAgendamentosDia = async (dentistaId: number, data: string): Promise<number> => {
        try {
            setLoading(true);
            setError(null);
            return await agendamentoService.contarAgendamentosDia(dentistaId, data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao contar agendamentos');
            return 0;
        } finally {
            setLoading(false);
        }
    };

    return { contarPorPaciente, contarPorStatus, contarAgendamentosDia, loading, error };
}