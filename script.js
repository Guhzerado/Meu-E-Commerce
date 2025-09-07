// Conectar com a API
fetch("produtos.json")
  .then(resposta => resposta.json())
  .then(produtos => {
    console.log("Lista de Produtos Carregados:");

    // Percorre cada produto do JSON
    produtos.forEach((produto, index) => {
      // Exibe o produto de forma organizada no console
      console.group(`Produto ${index + 1}`);
      console.log("Nome:", produto.nome);
      console.log("Descrição:", produto.descricao);
      console.log("Preço: R$", produto.preco.toFixed(2));
      console.log("Imagem:", produto.imagem);
      console.groupEnd();

      // FRONT END, cria dinamicamente o card
      const container = document.createElement("div");
      container.classList.add("produto");

      container.innerHTML = `
        <img src="${produto.imagem}" alt="${produto.nome}">
        <h2>${produto.nome}</h2>
        <p>${produto.descricao}</p>
        <p><strong>R$ ${produto.preco.toFixed(2)}</strong></p>
        <button onclick="comprar('${produto.nome}')">Comprar</button>
      `;

      document.getElementById("produtos").appendChild(container);
    });
  });

// Função de compra
function comprar(nome) {
  alert(`Você comprou: ${nome}`);

  // Mostra no console de forma organizada
  console.group("🛒 Compra realizada");
  console.log("Produto:", nome);
  console.groupEnd();
}
