import alert from './components/alert.js';
import { getProduct, updateProduct } from './data/store.js';

const queryString = document.location.search;
const params = new URLSearchParams(queryString);
const id = params.get('id');

let name = document.querySelector('#name');
let price = document.querySelector('#price');
let image = document.querySelector('#image');
let description = document.querySelector('#exampleFormControlTextarea1');
const form = document.querySelector('.editForm');
let featuredCheckbox = document.querySelector('#checkbox');

async function getSpecificProduct() {
  let product = getProduct(id);
  if (!product) {
    alert('alert-danger', 'Product not found');
    return;
  }

  name.value = product.name;
  description.value = product.description;
  image.value = product.image;
  price.value = product.price;
  featuredCheckbox.checked = product.featured;
}

getSpecificProduct();

form.onsubmit = async function (event) {
  event.preventDefault();
  let updatedProduct = {
    name: name.value,
    price: price.value,
    image: image.value,
    description: description.value,
  };

  updatedProduct.featured = featuredCheckbox.checked;
  updateProduct(id, updatedProduct);

  alert('alert-success', 'Product has been updated successfully');
};
