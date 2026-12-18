// ==========================================
// IDENTIFICAÇÃO DO GRUPO
// ==========================================

// Informe o número do grupo:
const grupo = "GRUPO XX";

// Informe os nomes completos dos integrantes:
const integrantes = [
  "Nome completo do aluno 1",
  "Nome completo do aluno 2",
  "Nome completo do aluno 3"
];

console.log(`Executando testes do ${grupo}`);
console.log(`Integrantes: ${integrantes.join(", ")}`);

// ==========================================
// TESTES AUTOMATIZADOS
// ==========================================

const { solicitarCartao } = require("../src/solicitaCartao");
const { consultarInadimplencia } = require("../src/consultaCliente");

jest.mock("../src/consultaCliente");

describe("D. Retorno da função", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    consultarInadimplencia.mockReturnValue(false);
  });

  test.each([
    ["inadimplente", true, 6000, "Não aprovado", 0],
    ["renda insuficiente", false, 1000, "Não aprovado", 0],
    ["Padrão", false, 2000, "Padrão", 1500],
    ["Premium", false, 6000, "Premium", 10000]
  ])(
    "13. retorna nome, modalidade, limite e motivo (%s)",
    (_cenario, inadimplente, renda, modalidade, limite) => {
      consultarInadimplencia.mockReturnValue(inadimplente);

      const resultado = solicitarCartao(
        "Maria Oliveira",
        30,
        "12345678900",
        renda
      );

      expect(resultado).toStrictEqual({
        nome: "Maria Oliveira",
        modalidade,
        limite,
        motivo: expect.any(String)
      });
    }
  );

  test.each([
    ["inadimplente", true, 6000],
    ["renda insuficiente", false, 1000],
    ["Padrão", false, 2000],
    ["Premium", false, 6000]
  ])(
    "14. remove os espaços no início e no final do nome (%s)",
    (_cenario, inadimplente, renda) => {
      consultarInadimplencia.mockReturnValue(inadimplente);

      const resultado = solicitarCartao(
        "   Maria Oliveira   ",
        30,
        "12345678900",
        renda
      );

      expect(resultado.nome).toBe("Maria Oliveira");
    }
  );
});
