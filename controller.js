const { ajustarEstoqueLivro, calcularMulta } = require("./service");

function devolverEmprestimo(livro, diasAtraso) {
  
  if (!livro) {
    return {
      sucesso: false,
      mensagem: "Livro não encontrado"
    };
  }

  const multa = calcularMulta(diasAtraso);

  livro.estoque = ajustarEstoqueLivro(livro.estoque);

  return {
    sucesso: true,
    multa: multa
  };
}

module.exports = { devolverEmprestimo };