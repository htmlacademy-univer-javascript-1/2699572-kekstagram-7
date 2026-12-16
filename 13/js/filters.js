import {getRandomInteger, debounce} from './util.js';
import {renderPictures, removePictures} from './render-pictures.js';

const imgFilters = document.querySelector('.img-filters');
const defaultFilter = imgFilters.querySelector('#filter-default');
const randomFilter = imgFilters.querySelector('#filter-random');
const discussedFilter = imgFilters.querySelector('#filter-discussed');

const filters = [defaultFilter, randomFilter, discussedFilter];

const getRandomPhotos = (photos) => {
  const shuffledPhotos = [...photos];

  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const j = getRandomInteger(0, i);

    [shuffledPhotos[i], shuffledPhotos[j]] =
      [shuffledPhotos[j], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, 10);
};

const getDiscussedPhotos = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);


const getFilteredPhotos = (photos, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPhotos(photos);

    case 'filter-discussed':
      return getDiscussedPhotos(photos);

    default:
      return photos;
  }
};

const initFilters = (photos) => {
  imgFilters.classList.remove('img-filters--inactive');

  const onFilterChange = debounce((filterId) => {
    const filteredPhotos = getFilteredPhotos(photos, filterId);

    removePictures();
    renderPictures(filteredPhotos);
  });

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      if (filter.classList.contains('img-filters__button--active')) {
        return;
      }

      filters.forEach((item) => {
        item.classList.remove('img-filters__button--active');
      });

      filter.classList.add('img-filters__button--active');

      onFilterChange(filter.id);
    });
  });
};

export {initFilters};
