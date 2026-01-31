import {StatusAgendamento} from "@/type/agenda/agendamento.type";


export enum TipoAcao {
    CRIACAO = 'CRIACAO',
    ATUALIZACAO = 'ATUALIZACAO',
    CONFIRMACAO = 'CONFIRMACAO',
    INICIO_ATENDIMENTO = 'INICIO_ATENDIMENTO',
    CONCLUSAO = 'CONCLUSAO',
    CANCELAMENTO = 'CANCELAMENTO',
    FALTA = 'FALTA',
    LEMBRETE_ENVIADO = 'LEMBRETE_ENVIADO',
    EXCLUSAO = 'EXCLUSAO',
}

export interface AgendamentoHistorico {
    id: number;
    agendamentoId: number;
    acao: TipoAcao;
    statusAnterior?: StatusAgendamento;
    statusNovo?: StatusAgendamento;
    usuarioResponsavel?: string;
    descricao?: string;
    detalhes?: string;
    dataHora: string;
    ipOrigem?: string;
}

export interface AgendamentoHistoricoRequest {
    agendamentoId: number;
    acao: TipoAcao;
    statusAnterior?: StatusAgendamento;
    statusNovo?: StatusAgendamento;
    usuarioResponsavel?: string;
    descricao?: string;
    detalhes?: string;
    ipOrigem?: string;
}

export interface AgendamentoHistoricoResponse {
    id: number;
    agendamentoId: number;
    acao: TipoAcao;
    statusAnterior?: StatusAgendamento;
    statusNovo?: StatusAgendamento;
    usuarioResponsavel?: string;
    descricao?: string;
    detalhes?: string;
    dataHora: string;
    ipOrigem?: string;
}

export const TipoAcaoLabel: Record<TipoAcao, string> = {
    [TipoAcao.CRIACAO]: 'Criação',
    [TipoAcao.ATUALIZACAO]: 'Atualização',
    [TipoAcao.CONFIRMACAO]: 'Confirmação',
    [TipoAcao.INICIO_ATENDIMENTO]: 'Início de Atendimento',
    [TipoAcao.CONCLUSAO]: 'Conclusão',
    [TipoAcao.CANCELAMENTO]: 'Cancelamento',
    [TipoAcao.FALTA]: 'Marcação de Falta',
    [TipoAcao.LEMBRETE_ENVIADO]: 'Lembrete Enviado',
    [TipoAcao.EXCLUSAO]: 'Exclusão',
};