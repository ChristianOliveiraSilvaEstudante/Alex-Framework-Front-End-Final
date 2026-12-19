export const IDADE_MINIMA = 16;
export const IDADE_MAXIMA = 120;

export const CURSOS = [
  { valor: "tads", rotulo: "Tecnologia em Análise e Desenvolvimento de Sistemas" },
  { valor: "eng-eletrica", rotulo: "Engenharia Elétrica" },
  { valor: "automacao", rotulo: "Tecnologia em Automação Industrial" },
  { valor: "info-internet", rotulo: "Técnico Integrado em Informática para Internet" },
  { valor: "eletrotecnica", rotulo: "Técnico Integrado em Eletrotécnica" },
];

export const TURNOS = [
  { valor: "matutino", rotulo: "Matutino" },
  { valor: "vespertino", rotulo: "Vespertino" },
  { valor: "noturno", rotulo: "Noturno" },
];

export const CAMPOS = [
  { nome: "nome", rotulo: "Nome completo" },
  { nome: "email", rotulo: "E-mail" },
  { nome: "cpf", rotulo: "CPF" },
  { nome: "nascimento", rotulo: "Data de nascimento" },
  { nome: "curso", rotulo: "Curso" },
  { nome: "turno", rotulo: "Turno" },
  { nome: "termos", rotulo: "Aceite dos termos" },
];

export const ORDEM_CAMPOS = CAMPOS.map((campo) => campo.nome);

export const VALORES_INICIAIS = {
  nome: "",
  email: "",
  cpf: "",
  nascimento: "",
  curso: "",
  turno: "",
  termos: false,
};

export function rotuloDoCampo(nome) {
  return CAMPOS.find((campo) => campo.nome === nome)?.rotulo ?? nome;
}

export function rotuloDaOpcao(opcoes, valor) {
  return opcoes.find((opcao) => opcao.valor === valor)?.rotulo ?? "";
}

export function somenteDigitos(texto) {
  return String(texto ?? "").replace(/\D/g, "");
}

export function validarCpf(cpf) {
  const digitos = somenteDigitos(cpf);
  if (digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) return false;

  const calcularDigito = (quantidade) => {
    let soma = 0;
    for (let i = 0; i < quantidade; i++) {
      soma += Number(digitos[i]) * (quantidade + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return calcularDigito(9) === Number(digitos[9]) && calcularDigito(10) === Number(digitos[10]);
}

export function formatarCpf(cpf) {
  const digitos = somenteDigitos(cpf);
  if (digitos.length !== 11) return cpf;
  return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

export function interpretarData(texto) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto ?? "");
  if (!partes) return null;
  const ano = Number(partes[1]);
  const mes = Number(partes[2]);
  const dia = Number(partes[3]);
  const data = new Date(ano, mes - 1, dia);
  if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) {
    return null;
  }
  return { ano, mes, dia };
}

export function calcularIdade(dataIso, hoje = new Date()) {
  const data = interpretarData(dataIso);
  if (!data) return null;
  let idade = hoje.getFullYear() - data.ano;
  const mesAtual = hoje.getMonth() + 1;
  if (mesAtual < data.mes || (mesAtual === data.mes && hoje.getDate() < data.dia)) {
    idade--;
  }
  return idade;
}

export function formatarData(dataIso) {
  const data = interpretarData(dataIso);
  if (!data) return dataIso;
  const doisDigitos = (numero) => String(numero).padStart(2, "0");
  return `${doisDigitos(data.dia)}/${doisDigitos(data.mes)}/${data.ano}`;
}

const REGEX_NOME = /^[\p{L}' -]+$/u;
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validarCampo(campo, valores, hoje = new Date()) {
  const valor = valores[campo];

  switch (campo) {
    case "nome": {
      const nome = String(valor ?? "").trim();
      if (!nome) return "Informe o nome completo.";
      if (!REGEX_NOME.test(nome)) return "Use apenas letras, espaços, apóstrofo ou hífen.";
      if (nome.split(/\s+/).length < 2) return "Informe nome e sobrenome.";
      return "";
    }
    case "email": {
      const email = String(valor ?? "").trim();
      if (!email) return "Informe o e-mail.";
      if (!REGEX_EMAIL.test(email)) return "E-mail inválido. Use o formato nome@exemplo.com.";
      return "";
    }
    case "cpf": {
      const cpf = String(valor ?? "").trim();
      if (!cpf) return "Informe o CPF.";
      if (!/^[\d.\-\s]+$/.test(cpf)) return "O CPF deve conter apenas números, pontos e hífen.";
      if (somenteDigitos(cpf).length !== 11) return "O CPF deve ter 11 dígitos.";
      if (!validarCpf(cpf)) return "CPF inválido: os dígitos verificadores não conferem.";
      return "";
    }
    case "nascimento": {
      if (!valor) return "Informe a data de nascimento.";
      const idade = calcularIdade(valor, hoje);
      if (idade === null) return "Data inválida. Use o formato dd/mm/aaaa.";
      if (idade < 0) return "A data de nascimento não pode estar no futuro.";
      if (idade < IDADE_MINIMA) {
        return `É preciso ter pelo menos ${IDADE_MINIMA} anos (idade informada: ${idade}).`;
      }
      if (idade > IDADE_MAXIMA) return `Verifique o ano: a idade passa de ${IDADE_MAXIMA} anos.`;
      return "";
    }
    case "curso":
      return CURSOS.some((curso) => curso.valor === valor) ? "" : "Selecione um curso.";
    case "turno":
      return TURNOS.some((turno) => turno.valor === valor) ? "" : "Escolha um turno.";
    case "termos":
      return valor === true ? "" : "É necessário aceitar os termos de matrícula.";
    default:
      return "";
  }
}

export function validarFormulario(valores, hoje = new Date()) {
  const erros = {};
  for (const campo of ORDEM_CAMPOS) {
    const mensagem = validarCampo(campo, valores, hoje);
    if (mensagem) erros[campo] = mensagem;
  }
  return erros;
}

export function listarErros(erros) {
  return ORDEM_CAMPOS.filter((campo) => erros[campo]).map((campo) => ({
    campo,
    rotulo: rotuloDoCampo(campo),
    mensagem: erros[campo],
  }));
}

export function primeiroCampoInvalido(erros) {
  return ORDEM_CAMPOS.find((campo) => erros[campo]) ?? null;
}

export function descreverQuantidade(quantidade) {
  if (quantidade === 0) return "nenhum campo com erro";
  return quantidade === 1 ? "1 campo com erro" : `${quantidade} campos com erro`;
}
