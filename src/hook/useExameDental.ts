'use client';

import { useState, useEffect } from 'react';
import {ExameDentalRequest, ExameDentalResponse} from "@/type/exame_dental.type";
import {exameDentalService} from "@/service/exame_dental.service";


export function useExamesDentais() {
    const [exames, setExames] = useState<ExameDentalResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchExames = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await exameDentalService.listarTodos();
            setExames(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar exames dentais');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExames();
    }, []);

    return { exames, loading, error, refetch: fetchExames };
}

export function useExamesDentaisPorPaciente(pacienteId: number | null) {
    const [exames, setExames] = useState<ExameDentalResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!pacienteId) {
            setExames([]);
            return;
        }

        const fetchExames = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await exameDentalService.listarPorPacienteOrdenado(pacienteId);
                setExames(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar exames do paciente');
            } finally {
                setLoading(false);
            }
        };

        fetchExames();
    }, [pacienteId]);

    return { exames, loading, error };
}

export function useExameDental(id: string | null) {
    const [exame, setExame] = useState<ExameDentalResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setExame(null);
            return;
        }

        const fetchExame = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await exameDentalService.buscarPorId(id);
                setExame(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar exame dental');
            } finally {
                setLoading(false);
            }
        };

        fetchExame();
    }, [id]);

    return { exame, loading, error };
}

export function useExameDentalActions() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const criar = async (data: ExameDentalRequest): Promise<ExameDentalResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await exameDentalService.criar(data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao criar exame dental';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const atualizar = async (id: string, data: ExameDentalRequest): Promise<ExameDentalResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await exameDentalService.atualizar(id, data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao atualizar exame dental';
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
            await exameDentalService.deletar(id);
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao deletar exame dental';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    return { criar, atualizar, deletar, loading, error };
}

export function useExamesDentaisPorPeriodo() {
    const [exames, setExames] = useState<ExameDentalResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const buscarPorPeriodo = async (dataInicio: string, dataFim: string) => {
        try {
            setLoading(true);
            setError(null);
            const data = await exameDentalService.listarPorPeriodo(dataInicio, dataFim);
            setExames(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar exames');
            setExames([]);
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
            const data = await exameDentalService.listarPorPacienteEPeriodo(pacienteId, dataInicio, dataFim);
            setExames(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar exames');
            setExames([]);
        } finally {
            setLoading(false);
        }
    };

    const limpar = () => {
        setExames([]);
        setError(null);
    };

    return { exames, loading, error, buscarPorPeriodo, buscarPorPacienteEPeriodo, limpar };
}

export function useExamesDentaisSearch() {
    const [exames, setExames] = useState<ExameDentalResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const buscarPorNomePaciente = async (nome: string) => {
        if (!nome.trim()) {
            setExames([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await exameDentalService.buscarPorNomePaciente(nome);
            setExames(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar exames');
            setExames([]);
        } finally {
            setLoading(false);
        }
    };

    const limpar = () => {
        setExames([]);
        setError(null);
    };

    return { exames, loading, error, buscarPorNomePaciente, limpar };
}

export function useExamesDentaisStats(pacienteId: number | null) {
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
                const data = await exameDentalService.contarPorPaciente(pacienteId);
                setCount(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao contar exames');
            } finally {
                setLoading(false);
            }
        };

        fetchCount();
    }, [pacienteId]);

    return { count, loading, error };
}