const GET_URL = 'https://29.javascript.htmlacademy.pro/kekstagram/data';
const POST_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const getData = () =>
  fetch(GET_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не удалось загрузить фотографии');
      }

      return response.json();
    });

const sendData = (body) =>
  fetch(POST_URL, {
    method: 'POST',
    body
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не удалось отправить фотографию');
      }

      return response;
    });

export { getData, sendData };
