export interface ExameDental {
    id: string;
    pacienteId: number;
    pacienteNome: string;
    dente: string;
    procedimento: string;
    valor: number;
    observacoes?: string;
    valorTotal?: number;
    criadoEm?: string;
    atualizadoEm?: string;
}

export interface ExameDentalRequest {
    pacienteId: number;
    pacienteNome: string;
    dente: string;
    procedimento: string;
    valor: number;
    observacoes?: string;
    valorTotal?: number;
}

export interface ExameDentalResponse {
    id: string;
    pacienteId: number;
    pacienteNome: string;
    dente: string;
    procedimento: string;
    valor: number;
    observacoes?: string;
    valorTotal?: number;
    criadoEm: string;
    atualizadoEm: string;
}

export type ExameDentalFormData = Omit<ExameDentalRequest, 'pacienteId' | 'pacienteNome'> & {
    pacienteId?: number;
    pacienteNome?: string;
};