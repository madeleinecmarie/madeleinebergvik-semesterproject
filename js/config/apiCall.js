import alert from '../components/alert.js';
import { getProducts, getProduct, getHeroImgs } from '../data/store.js';

// Svarer på de samme adressene som Strapi-API-et gjorde, men fra lokale data.
export const apiCall = async function (url) {
  try {
    const path = url.split('?')[0];
    if (path === '/hero-imgs') return getHeroImgs();
    if (path === '/skincares') return getProducts();

    const match = path.match(/^\/skincares\/(.+)$/);
    if (match) {
      const product = getProduct(match[1]);
      if (!product) throw new Error('Product not found');
      return product;
    }

    throw new Error(`Unknown endpoint: ${path}`);
  } catch (error) {
    alert('alert-danger', error.message);
    console.log(error);
  } finally {
    document.querySelector('.loading')?.classList.add('hide');
  }
};
