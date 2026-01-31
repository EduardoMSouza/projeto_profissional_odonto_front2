'use client';

import { useState, useEffect } from 'react';
import {PacienteRequest, PacienteResponse} from "@/type/paciente.type";
import {pacienteService} from "@/service/paciente.service";


export function usePacientes() {
    const [pacientes, setPacientes] = useState<PacienteResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchPacientes = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await pacienteService.listarTodos();
            setPacientes(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao carregar pacientes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPacientes();
    }, []);

    return { pacientes, loading, error, refetch: fetchPacientes };
}

export function usePaciente(id: string | null) {
    const [paciente, setPaciente] = useState<PacienteResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setPaciente(null);
            return;
        }

        const fetchPaciente = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await pacienteService.buscarPorId(id);
                setPaciente(data);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erro ao carregar paciente');
            } finally {
                setLoading(false);
            }
        };

        fetchPaciente();
    }, [id]);

    return { paciente, loading, error };
}

export function usePacienteActions() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const criar = async (data: PacienteRequest): Promise<PacienteResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await pacienteService.criar(data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao criar paciente';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    const atualizar = async (id: string, data: PacienteRequest): Promise<PacienteResponse | null> => {
        try {
            setLoading(true);
            setError(null);
            const result = await pacienteService.atualizar(id, data);
            return result;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao atualizar paciente';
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
            await pacienteService.deletar(id);
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Erro ao deletar paciente';
            setError(message);
            throw new Error(message);
        } finally {
            setLoading(false);
        }
    };

    return { criar, atualizar, deletar, loading, error };
}

export function usePacienteSearch() {
    const [pacientes, setPacientes] = useState<PacienteResponse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const buscarPorNome = async (nome: string) => {
        if (!nome.trim()) {
            setPacientes([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await pacienteService.buscarPorNome(nome);
            setPacientes(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar pacientes');
            setPacientes([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorProntuario = async (prontuario: string): Promise<PacienteResponse | null> => {
        if (!prontuario.trim()) {
            return null;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await pacienteService.buscarPorProntuario(prontuario);
            return data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Paciente não encontrado');
            return null;
        } finally {
            setLoading(false);
        }
    };

    const buscarPorCpf = async (cpf: string): Promise<PacienteResponse | null> => {
        if (!cpf.trim()) {
            return null;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await pacienteService.buscarPorCpf(cpf);
            return data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Paciente não encontrado');
            return null;
        } finally {
            setLoading(false);
        }
    };

    const buscarPorTelefone = async (telefone: string) => {
        if (!telefone.trim()) {
            setPacientes([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await pacienteService.buscarPorTelefone(telefone);
            setPacientes(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar pacientes');
            setPacientes([]);
        } finally {
            setLoading(false);
        }
    };

    const buscarPorConvenio = async (convenio: string) => {
        if (!convenio.trim()) {
            setPacientes([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const data = await pacienteService.buscarPorConvenio(convenio);
            setPacientes(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erro ao buscar pacientes');
            setPacientes([]);
        } finally {
            setLoading(false);
        }
    };

    const limpar = () => {
        setPacientes([]);
        setError(null);
    };

    return {
        pacientes,
        loading,
        error,
        buscarPorNome,
        buscarPorProntuario,
        buscarPorCpf,
        buscarPorTelefone,
        buscarPorConvenio,
        limpar,
    };
}