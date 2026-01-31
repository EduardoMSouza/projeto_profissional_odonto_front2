'use client';

import { useState, useEffect } from 'react';
import {EvolucaoTratamentoRequest, EvolucaoTratamentoResponse} from "@/type/evolucao_tratamento.type";
import {evolucaoTratamentoService} from "@/service/evolucao_tratamento.service";

export function useEvolucoesTratamento() {
    const [evolucoes, setEvolucoes] = useState<EvolucaoTratamentoResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchEvolucoes = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await evolucaoTratamentoService.listarTodos();
            setEvolucoes(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar evoluções de tratamento');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvolucoes();
    }, []);

    return { evolucoes, loading, error, refetch: fetchEvolucoes };
}

export function useEvolucoesTratamentoPorPaciente(pacienteId: number | null) {
    const [evolucoes, setEvolucoes] = useState<EvolucaoTratamentoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!pacienteId) {
            setEvolucoes([]);
            return;
        }

        const fetchEvolucoes = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await evolucaoTratamentoService.listarPorPacienteOrdenado(pacienteId);
                setEvolucoes(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar evoluções do paciente');
            } finally {
                setLoading(false);
            }
        };

        fetchEvolucoes();
    }, [pacienteId]);

    return { evolucoes, loading, error };
}

export function useEvolucaoTratamento(id: string | null) {
    const [evolucao, setEvolucao] = useState<EvolucaoTratamentoResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setEvolucao(null);
            return;
        }

        const fetchEvolucao = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await evolucaoTratamentoService.buscarPorId(id);
                setEvolucao(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar evolução de tratamento');
            } finally {
                setLoading(false);
            }
        };

        fetchEvolucao();
    }, [id]);

    return { evolucao, loading, error };
}

export function useEvolucaoTratamentoActions() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const criar = async (data: EvolucaoTratamentoRequest): Promise<EvolucaoTratamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await evolucaoTratamentoService.criar(data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao criar evolução de tratamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const atualizar = async (
        id: string,
        data: EvolucaoTratamentoRequest
    ): Promise<EvolucaoTratamentoResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await evolucaoTratamentoService.atualizar(id, data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao atualizar evolução de tratamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const deletar = async (id: string): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            await evolucaoTratamentoService.deletar(id);
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao deletar evolução de tratamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    return { criar, atualizar, deletar, loading, error };
}

export function useEvolucoesTratamentoPorPeriodo() {
    const [evolucoes, setEvolucoes] = useState<EvolucaoTratamentoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const buscarPorPeriodo = async (dataInicio: string, dataFim: string) => {
        try {
            setLoading(true);
            setError(null);
            const data = await evolucaoTratamentoService.listarPorPeriodo(dataInicio, dataFim);
            setEvolucoes(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar evoluções');
            setEvolucoes([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorPacienteEPeriodo = async (
        pacienteId: number,
        dataInicio: string,
        dataFim: string
    ) => {
        try {
            setLoading(true);
            setError(null);
            const data = await evolucaoTratamentoService.listarPorPacienteEPeriodo(
                pacienteId,
                dataInicio,
                dataFim
            );
            setEvolucoes(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar evoluções');
            setEvolucoes([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorPacienteEData = async (pacienteId: number, data: string) => {
        try {
            setLoading(true);
            setError(null);
            const result = await evolucaoTratamentoService.buscarPorPacienteEData(pacienteId, data);
            setEvolucoes(result);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar evoluções');
            setEvolucoes([]);
        } finally {
            setLoading(false);
        }
    };

    const limpar = () => {
        setEvolucoes([]);
        setError(null);
    };

    return {
        evolucoes,
        loading,
        error,
        buscarPorPeriodo,
        buscarPorPacienteEPeriodo,
        buscarPorPacienteEData,
        limpar,
    };
}

export function useEvolucoesTratamentoSearch() {
    const [evolucoes, setEvolucoes] = useState<EvolucaoTratamentoResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const buscarPorNomePaciente = async (nome: string) => {
        if (!nome.trim()) {
            setEvolucoes([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await evolucaoTratamentoService.buscarPorNomePaciente(nome);
            setEvolucoes(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar evoluções');
            setEvolucoes([]);
        } finally {
            setLoading(false);
        }
    };

    const limpar = () => {
        setEvolucoes([]);
        setError(null);
    };

    return { evolucoes, loading, error, buscarPorNomePaciente, limpar };
}

export function useEvolucoesTratamentoStats(pacienteId: number | null) {
    const [count, setCount] = useState<number>(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!pacienteId) {
            setCount(0);
            return;
        }

        const fetchCount = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await evolucaoTratamentoService.contarPorPaciente(pacienteId);
                setCount(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao contar evoluções');
            } finally {
                setLoading(false);
            }
        };

        fetchCount();
    }, [pacienteId]);

    return { count, loading, error };
}