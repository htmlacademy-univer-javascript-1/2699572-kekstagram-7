import {getData} from './api.js';
import {renderPictures} from './render-pictures.js';
import {initForm} from './form.js';
import {initEffects} from './effects.js';
import {initFilters} from './filters.js';

const ERROR_MESSAGE_TIMEOUT = 5000;

const showDataError = () => {
  const errorMessage = document.createElement('div');

  errorMessage.classList.add('data-error');
  errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

  document.body.append(errorMessage);

  setTimeout(() => {
    errorMessage.remove();
  }, ERROR_MESSAGE_TIMEOUT);
};

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(() => {
    showDataError();
  });

initEffects();
initForm();
