const GET_URL = 'https://29.javascript.htmlacademy.pro/kekstagram/data';
const POST_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const load = async (url, errorMessage, options = {}) => {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return response;
};

const getData = () =>
  load(GET_URL, 'Не удалось загрузить фотографии')
    .then((response) => response.json());

const sendData = (body) =>
  load(POST_URL, 'Не удалось отправить фотографию', {
    method: 'POST',
    body,
  });

export {getData, sendData};
