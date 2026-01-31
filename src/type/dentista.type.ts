export interface Dentista {
    id: number;
    nome: string;
    cro: string;
    cpf: string;
    rg?: string;
    dataNascimento?: string;
    telefone?: string;
    email?: string;
    especialidade?: string;
    ativo: boolean;
    criadoEm?: string;
    atualizadoEm?: string;
}

export interface DentistaRequest {
    nome: string;
    cro: string;
    cpf: string;
    rg?: string;
    dataNascimento?: string;
    telefone?: string;
    email?: string;
    especialidade?: string;
    ativo?: boolean;
}

export interface DentistaResponse {
    id: number;
    nome: string;
    cro: string;
    cpf: string;
    rg?: string;
    dataNascimento?: string;
    telefone?: string;
    email?: string;
    especialidade?: string;
    ativo: boolean;
    criadoEm: string;
    atualizadoEm: string;
}

export type DentistaFormData = Omit<DentistaRequest, 'ativo'> & {
    ativo?: boolean;
};