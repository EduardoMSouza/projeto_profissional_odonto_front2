'use client';

import { useState, useEffect } from 'react';
import {DentistaRequest, DentistaResponse} from "@/type/dentista.type";
import {dentistaService} from "@/service/dentista.service";


export function useDentistas() {
    const [dentistas, setDentistas] = useState<DentistaResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchDentistas = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await dentistaService.listarTodos();
            setDentistas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar dentistas');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDentistas();
    }, []);

    return { dentistas, loading, error, refetch: fetchDentistas };
}

export function useDentistasAtivos() {
    const [dentistas, setDentistas] = useState<DentistaResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchDentistas = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await dentistaService.listarAtivos();
            setDentistas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar dentistas');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDentistas();
    }, []);

    return { dentistas, loading, error, refetch: fetchDentistas };
}

export function useDentista(id: number | null) {
    const [dentista, setDentista] = useState<DentistaResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setDentista(null);
            return;
        }

        const fetchDentista = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await dentistaService.buscarPorId(id);
                setDentista(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar dentista');
            } finally {
                setLoading(false);
            }
        };

        fetchDentista();
    }, [id]);

    return { dentista, loading, error };
}

export function useDentistaActions() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const criar = async (data: DentistaRequest): Promise<DentistaResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await dentistaService.criar(data);
            return result;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao criar dentista');
            return null;
        } finally {
            setLoading(false);
        }
    };

    const atualizar = async (id: number, data: DentistaRequest): Promise<DentistaResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await dentistaService.atualizar(id, data);
            return result;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao atualizar dentista');
            return null;
        } finally {
            setLoading(false);
        }
    };

    const deletar = async (id: number): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            await dentistaService.deletar(id);
            return true;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao deletar dentista');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const inativar = async (id: number): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            await dentistaService.inativar(id);
            return true;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao inativar dentista');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const ativar = async (id: number): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            await dentistaService.ativar(id);
            return true;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao ativar dentista');
            return false;
        } finally {
            setLoading(false);
        }
    };

    return { criar, atualizar, deletar, inativar, ativar, loading, error };
}

export function useDentistasSearch() {
    const [dentistas, setDentistas] = useState<DentistaResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const buscarPorNome = async (nome: string) => {
        if (!nome.trim()) {
            setDentistas([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await dentistaService.buscarPorNome(nome);
            setDentistas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar dentistas');
            setDentistas([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorEspecialidade = async (especialidade: string) => {
        if (!especialidade.trim()) {
            setDentistas([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await dentistaService.buscarPorEspecialidade(especialidade);
            setDentistas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar dentistas');
            setDentistas([]);
        } finally {
            setLoading(false);
        }
    };

    const limpar = () => {
        setDentistas([]);
        setError(null);
    };

    return { dentistas, loading, error, buscarPorNome, buscarPorEspecialidade, limpar };
}