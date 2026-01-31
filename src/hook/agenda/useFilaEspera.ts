'use client';

import { useState, useEffect } from 'react';
import {FilaEsperaRequest, FilaEsperaResponse, PeriodoPreferencial, StatusFila} from "@/type/agenda/fila_espera.type";
import {filaEsperaService} from "@/service/agenda/fila_espera.service";
import {TipoProcedimento} from "@/type/agenda/agendamento.type";

export function useFilasEspera() {
    const [filas, setFilas] = useState<FilaEsperaResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchFilas = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await filaEsperaService.listarTodos();
            setFilas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar filas de espera');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFilas();
    }, []);

    return { filas, loading, error, refetch: fetchFilas };
}

export function useFilasEsperaAtivas() {
    const [filas, setFilas] = useState<FilaEsperaResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchFilas = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await filaEsperaService.listarFilasAtivas();
            setFilas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar filas ativas');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFilas();
    }, []);

    return { filas, loading, error, refetch: fetchFilas };
}

export function useFilaEspera(id: number | null) {
    const [fila, setFila] = useState<FilaEsperaResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setFila(null);
            return;
        }

        const fetchFila = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await filaEsperaService.buscarPorId(id);
                setFila(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar fila de espera');
            } finally {
                setLoading(false);
            }
        };

        fetchFila();
    }, [id]);

    return { fila, loading, error };
}

export function useFilasEsperaPorPaciente(pacienteId: number | null) {
    const [filas, setFilas] = useState<FilaEsperaResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!pacienteId) {
            setFilas([]);
            return;
        }

        const fetchFilas = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await filaEsperaService.listarPorPaciente(pacienteId);
                setFilas(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar filas do paciente');
            } finally {
                setLoading(false);
            }
        };

        fetchFilas();
    }, [pacienteId]);

    return { filas, loading, error };
}

export function useFilaEsperaActions() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const criar = async (data: FilaEsperaRequest): Promise<FilaEsperaResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await filaEsperaService.criar(data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao criar fila de espera';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const atualizar = async (id: number, data: FilaEsperaRequest): Promise<FilaEsperaResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await filaEsperaService.atualizar(id, data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao atualizar fila de espera';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const notificar = async (id: number): Promise<FilaEsperaResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await filaEsperaService.notificar(id);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao notificar';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const converterEmAgendamento = async (id: number, agendamentoId: number): Promise<FilaEsperaResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await filaEsperaService.converterEmAgendamento(id, agendamentoId);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao converter em agendamento';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const cancelar = async (id: number): Promise<FilaEsperaResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await filaEsperaService.cancelar(id);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao cancelar fila de espera';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const incrementarTentativaContato = async (id: number): Promise<FilaEsperaResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await filaEsperaService.incrementarTentativaContato(id);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao incrementar tentativa';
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
            await filaEsperaService.deletar(id);
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao deletar fila de espera';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    return {
        criar,
        atualizar,
        notificar,
        converterEmAgendamento,
        cancelar,
        incrementarTentativaContato,
        deletar,
        loading,
        error,
    };
}

export function useFilasEsperaSearch() {
    const [filas, setFilas] = useState<FilaEsperaResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const buscarPorPacienteNome = async (nome: string) => {
        if (!nome.trim()) {
            setFilas([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await filaEsperaService.buscarPorPacienteNome(nome);
            setFilas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar filas');
            setFilas([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorDentistaNome = async (nome: string) => {
        if (!nome.trim()) {
            setFilas([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await filaEsperaService.buscarPorDentistaNome(nome);
            setFilas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar filas');
            setFilas([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorStatus = async (status: StatusFila) => {
        try {
            setLoading(true);
            setError(null);
            const data = await filaEsperaService.listarPorStatus(status);
            setFilas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar filas');
            setFilas([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorTipoProcedimento = async (tipo: TipoProcedimento) => {
        try {
            setLoading(true);
            setError(null);
            const data = await filaEsperaService.listarPorTipoProcedimento(tipo);
            setFilas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar filas');
            setFilas([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorPeriodoPreferencial = async (periodo: PeriodoPreferencial) => {
        try {
            setLoading(true);
            setError(null);
            const data = await filaEsperaService.listarPorPeriodoPreferencial(periodo);
            setFilas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar filas');
            setFilas([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorPrioridadeMinima = async (prioridade: number) => {
        try {
            setLoading(true);
            setError(null);
            const data = await filaEsperaService.listarPorPrioridadeMinima(prioridade);
            setFilas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar filas');
            setFilas([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarCompativeis = async (dentistaId: number, data: string, horaInicio: string) => {
        try {
            setLoading(true);
            setError(null);
            const result = await filaEsperaService.listarCompativeis(dentistaId, data, horaInicio);
            setFilas(result);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar filas compatíveis');
            setFilas([]);
        } finally {
            setLoading(false);
        }
    };

    const limpar = () => {
        setFilas([]);
        setError(null);
    };

    return {
        filas,
        loading,
        error,
        buscarPorPacienteNome,
        buscarPorDentistaNome,
        buscarPorStatus,
        buscarPorTipoProcedimento,
        buscarPorPeriodoPreferencial,
        buscarPorPrioridadeMinima,
        buscarCompativeis,
        limpar,
    };
}

export function useFilasEsperaStats() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const contarPorStatus = async (status: StatusFila): Promise<number> => {
        try {
            setLoading(true);
            setError(null);
            return await filaEsperaService.contarPorStatus(status);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao contar filas');
            return 0;
        } finally {
            setLoading(false);
        }
    };

    const contarPorPaciente = async (pacienteId: number): Promise<number> => {
        try {
            setLoading(true);
            setError(null);
            return await filaEsperaService.contarPorPaciente(pacienteId);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao contar filas');
            return 0;
        } finally {
            setLoading(false);
        }
    };

    const contarFilasAtivas = async (): Promise<number> => {
        try {
            setLoading(true);
            setError(null);
            return await filaEsperaService.contarFilasAtivas();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao contar filas ativas');
            return 0;
        } finally {
            setLoading(false);
        }
    };

    return { contarPorStatus, contarPorPaciente, contarFilasAtivas, loading, error };
}

export function useFilasEsperaPendentes() {
    const [filas, setFilas] = useState<FilaEsperaResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchFilasPendentes = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await filaEsperaService.listarPendentesNotificacao();
            setFilas(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar filas pendentes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFilasPendentes();
    }, []);

    return { filas, loading, error, refetch: fetchFilasPendentes };
}