export enum StatusAgendamento {
    AGENDADO = 'AGENDADO',
    CONFIRMADO = 'CONFIRMADO',
    EM_ATENDIMENTO = 'EM_ATENDIMENTO',
    CONCLUIDO = 'CONCLUIDO',
    CANCELADO = 'CANCELADO',
    FALTOU = 'FALTOU',
}

export enum TipoProcedimento {
    CONSULTA = 'CONSULTA',
    LIMPEZA = 'LIMPEZA',
    RESTAURACAO = 'RESTAURACAO',
    EXTRACAO = 'EXTRACAO',
    CANAL = 'CANAL',
    CLAREAMENTO = 'CLAREAMENTO',
    ORTODONTIA = 'ORTODONTIA',
    IMPLANTE = 'IMPLANTE',
    PROTESE = 'PROTESE',
    AVALIACAO = 'AVALIACAO',
    RETORNO = 'RETORNO',
    EMERGENCIA = 'EMERGENCIA',
    OUTROS = 'OUTROS',
}

export interface Agendamento {
    id: number;
    pacienteId: number;
    pacienteNome: string;
    dentistaId: number;
    dentistaNome: string;
    dataConsulta: string;
    horaInicio: string;
    horaFim: string;
    status: StatusAgendamento;
    tipoProcedimento?: TipoProcedimento;
    observacoes?: string;
    ativo: boolean;
    criadoEm?: string;
    atualizadoEm?: string;
    criadoPor?: string;
    atualizadoPor?: string;
    canceladoPor?: string;
    canceladoEm?: string;
    motivoCancelamento?: string;
    confirmadoEm?: string;
    lembreteEnviado?: boolean;
    lembreteEnviadoEm?: string;
    duracaoMinutos?: number;
    consultaPassada?: boolean;
    consultaHoje?: boolean;
}

export interface AgendamentoRequest {
    pacienteId: number;
    pacienteNome: string;
    dentistaId: number;
    dentistaNome: string;
    dataConsulta: string;
    horaInicio: string;
    horaFim: string;
    status?: StatusAgendamento;
    tipoProcedimento?: TipoProcedimento;
    observacoes?: string;
    ativo?: boolean;
    criadoPor?: string;
}

export interface AgendamentoResponse {
    id: number;
    pacienteId: number;
    pacienteNome: string;
    dentistaId: number;
    dentistaNome: string;
    dataConsulta: string;
    horaInicio: string;
    horaFim: string;
    status: StatusAgendamento;
    tipoProcedimento?: TipoProcedimento;
    observacoes?: string;
    ativo: boolean;
    criadoEm: string;
    atualizadoEm: string;
    criadoPor?: string;
    atualizadoPor?: string;
    canceladoPor?: string;
    canceladoEm?: string;
    motivoCancelamento?: string;
    confirmadoEm?: string;
    lembreteEnviado: boolean;
    lembreteEnviadoEm?: string;
    duracaoMinutos: number;
    consultaPassada: boolean;
    consultaHoje: boolean;
}

export type AgendamentoFormData = Omit<AgendamentoRequest, 'pacienteId' | 'pacienteNome' | 'dentistaId' | 'dentistaNome'> & {
    pacienteId?: number;
    pacienteNome?: string;
    dentistaId?: number;
    dentistaNome?: string;
};

export const StatusAgendamentoLabel: Record<StatusAgendamento, string> = {
    [StatusAgendamento.AGENDADO]: 'Agendado',
    [StatusAgendamento.CONFIRMADO]: 'Confirmado',
    [StatusAgendamento.EM_ATENDIMENTO]: 'Em Atendimento',
    [StatusAgendamento.CONCLUIDO]: 'Concluído',
    [StatusAgendamento.CANCELADO]: 'Cancelado',
    [StatusAgendamento.FALTOU]: 'Faltou',
};

export const TipoProcedimentoLabel: Record<TipoProcedimento, string> = {
    [TipoProcedimento.CONSULTA]: 'Consulta',
    [TipoProcedimento.LIMPEZA]: 'Limpeza',
    [TipoProcedimento.RESTAURACAO]: 'Restauração',
    [TipoProcedimento.EXTRACAO]: 'Extração',
    [TipoProcedimento.CANAL]: 'Tratamento de Canal',
    [TipoProcedimento.CLAREAMENTO]: 'Clareamento',
    [TipoProcedimento.ORTODONTIA]: 'Ortodontia',
    [TipoProcedimento.IMPLANTE]: 'Implante',
    [TipoProcedimento.PROTESE]: 'Prótese',
    [TipoProcedimento.AVALIACAO]: 'Avaliação',
    [TipoProcedimento.RETORNO]: 'Retorno',
    [TipoProcedimento.EMERGENCIA]: 'Emergência',
    [TipoProcedimento.OUTROS]: 'Outros',
};