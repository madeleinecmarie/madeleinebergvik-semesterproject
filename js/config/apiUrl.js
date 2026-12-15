// Den opprinnelige Strapi-backenden på Heroku kjører ikke lenger.
// Dataene lastes nå lokalt fra js/data/ (se js/data/store.js).
export const apiUrl = '';

export const headers = {
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('jwt')}`,
  },
};
