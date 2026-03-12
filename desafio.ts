interface Produto {
  id: number;
  nome: string;
  preco: number;
  categoria: string;
}

type ProdutoResumo = Pick<Produto, "nome" | "preco">;

const cardapio: Produto[] = [
  { id: 1, nome: "Hambúrguer Artesanal", preco: 35.90, categoria: "Lanches" },
  { id: 2, nome: "Batata Frita G", preco: 18.50, categoria: "Acompanhamentos" },
  { id: 3, nome: "Suco de Laranja 500ml", preco: 12.00, categoria: "Bebidas" },
  { id: 4, nome: "Refrigerante Lata", preco: 7.50, categoria: "Bebidas" },
];

const adicionarItem = (carrinho: Produto[], novoProduto: Produto): Produto[] => {
  return [...carrinho, novoProduto];
};

const buscarPorCategoria = (produtos: Produto[], categoria: string): Produto[] => {
  return produtos.filter((p) => p.categoria === categoria);
};

const calcularTotal = (carrinho: Produto[]): number => {
  return carrinho.reduce((acc, produto) => acc + produto.preco, 0);
};

let meuCarrinho: Produto[] = [];

meuCarrinho = adicionarItem(meuCarrinho, cardapio[0]);
meuCarrinho = adicionarItem(meuCarrinho, cardapio[1]);

const total = calcularTotal(meuCarrinho);

console.log(`Total a pagar: R$ ${total.toFixed(2)}`);