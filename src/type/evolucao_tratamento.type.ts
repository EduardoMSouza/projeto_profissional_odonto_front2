export interface EvolucaoTratamento {
    id: string;
    pacienteId: number;
    pacienteNome: string;
    data: string;
    evolucao: string;
    intercorrencias?: string;
    assinaturaPaciente?: string;
    criadoEm?: string;
    atualizadoEm?: string;
}

export interface EvolucaoTratamentoRequest {
    pacienteId: number;
    pacienteNome: string;
    data: string;
    evolucao: string;
    intercorrencias?: string;
    assinaturaPaciente?: string;
}

export interface EvolucaoTratamentoResponse {
    id: string;
    pacienteId: number;
    pacienteNome: string;
    data: string;
    evolucao: string;
    intercorrencias?: string;
    assinaturaPaciente?: string;
    criadoEm: string;
    atualizadoEm: string;
}

export type EvolucaoTratamentoFormData = Omit<EvolucaoTratamentoRequest, 'pacienteId' | 'pacienteNome'> & {
    pacienteId?: number;
    pacienteNome?: string;
};