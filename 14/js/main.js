import {getData} from './api.js';
import {renderPictures} from './render-pictures.js';
import {initForm} from './form.js';
import {initScale} from './scale.js';
import {initEffects} from './effects.js';
import {initFilters} from './filters.js';

const showDataError = () => {
  const errorMessage = document.createElement('div');

  errorMessage.classList.add('data-error');
  errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

  document.body.append(errorMessage);

  setTimeout(() => {
    errorMessage.remove();
  }, 5000);
};

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(() => {
    showDataError();
  });

initScale();
initEffects();
initForm();
