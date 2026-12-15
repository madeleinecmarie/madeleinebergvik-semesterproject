import { seedProducts, heroImgs } from './products.js';

// Demo-lager: produktene starter med originaldataene, og endringer fra
// adminsidene lagres i nettleseren (localStorage) for den som besøker siden.
const KEY = 'ili-products';

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return saved;
  } catch (error) {
    // Ugyldige data: start på nytt fra originaldataene.
  }
  return seedProducts.map((product) => ({ ...product }));
}

function write(products) {
  try {
    localStorage.setItem(KEY, JSON.stringify(products));
  } catch (error) {
    console.log(error);
  }
}

export function getProducts() {
  return read();
}

export function getProduct(id) {
  return read().find((product) => String(product.id) === String(id));
}

export function addProduct(product) {
  const products = read();
  const id = Math.max(0, ...products.map((item) => Number(item.id))) + 1;
  const created = { alt: product.name, meta: product.description, ...product, id };
  products.push(created);
  write(products);
  return created;
}

export function updateProduct(id, changes) {
  const products = read().map((product) =>
    String(product.id) === String(id) ? { ...product, ...changes } : product,
  );
  write(products);
  return getProduct(id);
}

export function deleteProduct(id) {
  write(read().filter((product) => String(product.id) !== String(id)));
}

export function getHeroImgs() {
  return heroImgs;
}
