import { textboxLength, emailAddress } from './libs/validation.js';
import alert from './components/alert.js';

let form = document.querySelector('.form');
let email = document.querySelector('#email');
let password = document.querySelector('#password');

form.onsubmit = async function (event) {
  event.preventDefault();

  if (textboxLength(password.value, 1) && emailAddress(email.value)) {
    // Demo-innlogging: backenden kjører ikke lenger, så alle gyldige
    // e-postadresser og passord slipper inn i adminsidene.
    localStorage.setItem('jwt', 'demo');
    localStorage.setItem('user', JSON.stringify({ email: email.value, demo: true }));
    window.location.href = './dashboard.html';
  } else {
    alert(
      'alert-danger',
      'The username or password you have entered is not correct',
    );
  }
};
