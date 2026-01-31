import { TipoProcedimento } from './agendamento';

export enum StatusFila {
    AGUARDANDO = 'AGUARDANDO',
    NOTIFICADO = 'NOTIFICADO',
    CONVERTIDO = 'CONVERTIDO',
    CANCELADO = 'CANCELADO',
    EXPIRADO = 'EXPIRADO',
}

export enum PeriodoPreferencial {
    MANHA = 'MANHA',
    TARDE = 'TARDE',
    QUALQUER = 'QUALQUER',
}

export interface FilaEspera {
    id: number;
    pacienteId: number;
    pacienteNome: string;
    dentistaId?: number;
    dentistaNome?: string;
    tipoProcedimento?: TipoProcedimento;
    dataPreferencial?: string;
    horaInicioPreferencial?: string;
    horaFimPreferencial?: string;
    periodoPreferencial?: PeriodoPreferencial;
    status: StatusFila;
    observacoes?: string;
    prioridade: number;
    aceitaQualquerHorario: boolean;
    aceitaQualquerDentista: boolean;
    criadoEm: string;
    atualizadoEm: string;
    criadoPor?: string;
    agendamentoId?: number;
    convertidoEm?: string;
    notificado: boolean;
    notificadoEm?: string;
    tentativasContato: number;
    ultimaTentativaContato?: string;
    ativa: boolean;
    expirado: boolean;
}

export interface FilaEsperaRequest {
    pacienteId: number;
    pacienteNome: string;
    dentistaId?: number;
    dentistaNome?: string;
    tipoProcedimento?: TipoProcedimento;
    dataPreferencial?: string;
    horaInicioPreferencial?: string;
    horaFimPreferencial?: string;
    periodoPreferencial?: PeriodoPreferencial;
    status?: StatusFila;
    observacoes?: string;
    prioridade?: number;
    aceitaQualquerHorario?: boolean;
    aceitaQualquerDentista?: boolean;
    criadoPor?: string;
}

export interface FilaEsperaResponse {
    id: number;
    pacienteId: number;
    pacienteNome: string;
    dentistaId?: number;
    dentistaNome?: string;
    tipoProcedimento?: TipoProcedimento;
    dataPreferencial?: string;
    horaInicioPreferencial?: string;
    horaFimPreferencial?: string;
    periodoPreferencial?: PeriodoPreferencial;
    status: StatusFila;
    observacoes?: string;
    prioridade: number;
    aceitaQualquerHorario: boolean;
    aceitaQualquerDentista: boolean;
    criadoEm: string;
    atualizadoEm: string;
    criadoPor?: string;
    agendamentoId?: number;
    convertidoEm?: string;
    notificado: boolean;
    notificadoEm?: string;
    tentativasContato: number;
    ultimaTentativaContato?: string;
    ativa: boolean;
    expirado: boolean;
}

export type FilaEsperaFormData = Omit<FilaEsperaRequest, 'pacienteId' | 'pacienteNome'> & {
    pacienteId?: number;
    pacienteNome?: string;
};

export const StatusFilaLabel: Record<StatusFila, string> = {
    [StatusFila.AGUARDANDO]: 'Aguardando Vaga',
    [StatusFila.NOTIFICADO]: 'Notificado',
    [StatusFila.CONVERTIDO]: 'Convertido em Agendamento',
    [StatusFila.CANCELADO]: 'Cancelado',
    [StatusFila.EXPIRADO]: 'Expirado',
};

export const PeriodoPreferencialLabel: Record<PeriodoPreferencial, string> = {
    [PeriodoPreferencial.MANHA]: 'Manhã',
    [PeriodoPreferencial.TARDE]: 'Tarde',
    [PeriodoPreferencial.QUALQUER]: 'Qualquer Horário',
};