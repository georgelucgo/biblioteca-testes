const { devolverEmprestimo } = require("./controller");

describe("Teste de integração - devolução", () => {

  test("devolução válida", () => {
    const livro = { nome: "Livro A", estoque: 1 };
    const resultado = devolverEmprestimo(livro, 0);
    expect(resultado.sucesso).toBe(true);
    expect(livro.estoque).toBe(2);
  });

  test("livro não encontrado", () => {
    const resultado = devolverEmprestimo(null, 0);

    expect(resultado.sucesso).toBe(false);
    expect(resultado.mensagem).toBe("Livro não encontrado");
  });

  test("multa calculada corretamente", () => {
    const livro = { nome: "Livro A", estoque: 1 };

    const resultado = devolverEmprestimo(livro, 3);

    expect(resultado.multa).toBe(6);
  });

});