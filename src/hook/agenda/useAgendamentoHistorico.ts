'use client';

import { useState, useEffect } from 'react';
import {
    AgendamentoHistoricoRequest,
    AgendamentoHistoricoResponse,
    TipoAcao
} from "@/type/agenda/agendamento_historico.type";
import {agendamentoHistoricoService} from "@/service/agenda/agendamento_historico.service";

export function useAgendamentosHistorico() {
    const [historicos, setHistoricos] = useState<AgendamentoHistoricoResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchHistoricos = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoHistoricoService.listarTodos();
            setHistoricos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar históricos');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistoricos();
    }, []);

    return { historicos, loading, error, refetch: fetchHistoricos };
}

export function useAgendamentoHistoricoPorAgendamento(agendamentoId: number | null) {
    const [historicos, setHistoricos] = useState<AgendamentoHistoricoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!agendamentoId) {
            setHistoricos([]);
            return;
        }

        const fetchHistoricos = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await agendamentoHistoricoService.listarPorAgendamento(agendamentoId);
                setHistoricos(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar histórico do agendamento');
            } finally {
                setLoading(false);
            }
        };

        fetchHistoricos();
    }, [agendamentoId]);

    return { historicos, loading, error };
}

export function useAgendamentoHistorico(id: number | null) {
    const [historico, setHistorico] = useState<AgendamentoHistoricoResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setHistorico(null);
            return;
        }

        const fetchHistorico = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await agendamentoHistoricoService.buscarPorId(id);
                setHistorico(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar histórico');
            } finally {
                setLoading(false);
            }
        };

        fetchHistorico();
    }, [id]);

    return { historico, loading, error };
}

export function useAgendamentoHistoricoActions() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const criar = async (data: AgendamentoHistoricoRequest): Promise<AgendamentoHistoricoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await agendamentoHistoricoService.criar(data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao criar histórico';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    return { criar, loading, error };
}

export function useAgendamentosHistoricoRecentes(limit: number = 50) {
    const [historicos, setHistoricos] = useState<AgendamentoHistoricoResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchHistoricos = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoHistoricoService.listarAcoesRecentes(limit);
            setHistoricos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar ações recentes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistoricos();
    }, [limit]);

    return { historicos, loading, error, refetch: fetchHistoricos };
}

export function useAgendamentosHistoricoSearch() {
    const [historicos, setHistoricos] = useState<AgendamentoHistoricoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const buscarPorAcao = async (acao: TipoAcao) => {
        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoHistoricoService.listarPorAcao(acao);
            setHistoricos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar históricos');
            setHistoricos([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorUsuario = async (usuario: string) => {
        if (!usuario.trim()) {
            setHistoricos([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoHistoricoService.listarPorUsuario(usuario);
            setHistoricos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar históricos');
            setHistoricos([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorPeriodo = async (inicio: string, fim: string) => {
        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoHistoricoService.listarPorPeriodo(inicio, fim);
            setHistoricos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar históricos');
            setHistoricos([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorAgendamentoEPeriodo = async (agendamentoId: number, inicio: string, fim: string) => {
        try {
            setLoading(true);
            setError(null);
            const data = await agendamentoHistoricoService.listarPorAgendamentoEPeriodo(agendamentoId, inicio, fim);
            setHistoricos(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar históricos');
            setHistoricos([]);
        } finally {
            setLoading(false);
        }
    };

    const limpar = () => {
        setHistoricos([]);
        setError(null);
    };

    return {
        historicos,
        loading,
        error,
        buscarPorAcao,
        buscarPorUsuario,
        buscarPorPeriodo,
        buscarPorAgendamentoEPeriodo,
        limpar,
    };
}

export function useAgendamentosHistoricoStats() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const contarPorAcao = async (acao: TipoAcao): Promise<number> => {
        try {
            setLoading(true);
            setError(null);
            return await agendamentoHistoricoService.contarPorAcao(acao);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao contar históricos');
            return 0;
        } finally {
            setLoading(false);
        }
    };

    const contarPorAgendamento = async (agendamentoId: number): Promise<number> => {
        try {
            setLoading(true);
            setError(null);
            return await agendamentoHistoricoService.contarPorAgendamento(agendamentoId);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao contar históricos');
            return 0;
        } finally {
            setLoading(false);
        }
    };

    return { contarPorAcao, contarPorAgendamento, loading, error };
}