export interface Paciente {
    id: string;
    prontuario: string;
    nome: string;
    telefone?: string;
    rg?: string;
    orgaoExpedidor?: string;
    cpf?: string;
    dataNascimento?: string;
    sexo?: string;
    naturalidade?: string;
    nacionalidade?: string;
    estadoCivil?: string;
    profissao?: string;
    enderecoResidencial?: string;
    indicadoPor?: string;
    convenio?: string;
    numeroInscricao?: string;

    // Responsável
    responsavelNome?: string;
    responsavelRg?: string;
    responsavelOrgaoExpedidor?: string;
    responsavelCpf?: string;
    responsavelEstadoCivil?: string;
    responsavelConjuge?: string;
    responsavelRgConjuge?: string;
    responsavelOrgaoExpedidorConjuge?: string;
    responsavelCpfConjuge?: string;

    // Anamnese
    febreReumatica?: boolean;
    hepatite?: boolean;
    diabetes?: boolean;
    hipertensaoArterial?: boolean;
    portadorHiv?: boolean;
    alteracaoCoagulacao?: boolean;
    reacoesAlergicas?: boolean;
    doencasSystemicas?: boolean;
    tratamentosMedicosAnteriores?: string;
    internacaoRecente?: boolean;
    utilizandoMedicacao?: boolean;
    medicacaoNome?: string;
    medicacaoQuantidade?: string;
    medicacaoTempo?: string;
    bebidasAlcoolicas?: boolean;
    problemasCardiacos?: boolean;
    problemasRenais?: boolean;
    problemasGastricos?: boolean;
    problemasRespiratorios?: boolean;
    problemasAlergicos?: boolean;
    problemasArticulares?: boolean;
    queixaPrincipal?: string;

    // Questionário
    sofreDoenca?: boolean;
    doencaQual?: string;
    emTratamentoMedico?: boolean;
    gravidez?: boolean;
    fazendoUsoMedicacao?: boolean;
    medicacaoQual?: string;
    medicoAssistente?: string;
    medicoTelefone?: string;
    temAlergia?: boolean;
    alergiaQual?: string;
    foiOperado?: boolean;
    operacaoQual?: string;
    problemasCicatrizacao?: boolean;
    problemasAnestesia?: boolean;
    problemasHemorragia?: boolean;
    habitos?: string;
    antecedentesFamiliares?: string;

    // Inspeção
    lingua?: string;
    mucosa?: string;
    palato?: string;
    labios?: string;
    gengivas?: string;
    nariz?: string;
    face?: string;
    ganglios?: string;
    glandulasSalivares?: string;
    alteracaoOclusao?: boolean;
    alteracaoOclusaoTipo?: string;
    protese?: boolean;
    proteseTipo?: string;
    outrasObservacoes?: string;

    criadoEm?: string;
    atualizadoEm?: string;
}

export interface PacienteRequest {
    prontuario: string;
    nome: string;
    telefone?: string;
    rg?: string;
    orgaoExpedidor?: string;
    cpf?: string;
    dataNascimento?: string;
    sexo?: string;
    naturalidade?: string;
    nacionalidade?: string;
    estadoCivil?: string;
    profissao?: string;
    enderecoResidencial?: string;
    indicadoPor?: string;
    convenio?: string;
    numeroInscricao?: string;

    responsavelNome?: string;
    responsavelRg?: string;
    responsavelOrgaoExpedidor?: string;
    responsavelCpf?: string;
    responsavelEstadoCivil?: string;
    responsavelConjuge?: string;
    responsavelRgConjuge?: string;
    responsavelOrgaoExpedidorConjuge?: string;
    responsavelCpfConjuge?: string;

    febreReumatica?: boolean;
    hepatite?: boolean;
    diabetes?: boolean;
    hipertensaoArterial?: boolean;
    portadorHiv?: boolean;
    alteracaoCoagulacao?: boolean;
    reacoesAlergicas?: boolean;
    doencasSystemicas?: boolean;
    tratamentosMedicosAnteriores?: string;
    internacaoRecente?: boolean;
    utilizandoMedicacao?: boolean;
    medicacaoNome?: string;
    medicacaoQuantidade?: string;
    medicacaoTempo?: string;
    bebidasAlcoolicas?: boolean;
    problemasCardiacos?: boolean;
    problemasRenais?: boolean;
    problemasGastricos?: boolean;
    problemasRespiratorios?: boolean;
    problemasAlergicos?: boolean;
    problemasArticulares?: boolean;
    queixaPrincipal?: string;

    sofreDoenca?: boolean;
    doencaQual?: string;
    emTratamentoMedico?: boolean;
    gravidez?: boolean;
    fazendoUsoMedicacao?: boolean;
    medicacaoQual?: string;
    medicoAssistente?: string;
    medicoTelefone?: string;
    temAlergia?: boolean;
    alergiaQual?: string;
    foiOperado?: boolean;
    operacaoQual?: string;
    problemasCicatrizacao?: boolean;
    problemasAnestesia?: boolean;
    problemasHemorragia?: boolean;
    habitos?: string;
    antecedentesFamiliares?: string;

    lingua?: string;
    mucosa?: string;
    palato?: string;
    labios?: string;
    gengivas?: string;
    nariz?: string;
    face?: string;
    ganglios?: string;
    glandulasSalivares?: string;
    alteracaoOclusao?: boolean;
    alteracaoOclusaoTipo?: string;
    protese?: boolean;
    proteseTipo?: string;
    outrasObservacoes?: string;
}

export type PacienteResponse = Paciente;

export type PacienteFormData = PacienteRequest;