const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];
function findTshirts(productList) {
  for (let i = 0; i < productList.length; i++) {
    const product = productList[i];

    if (product.includes("Camiseta")) {
      console.log(product);
    }
  }
}

findTshirts(products);
