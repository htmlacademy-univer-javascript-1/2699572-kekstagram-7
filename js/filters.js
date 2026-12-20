import {getRandomInteger, debounce} from './util.js';
import {renderPictures, removePictures} from './render-pictures.js';

const RANDOM_PHOTOS_COUNT = 10;
const ACTIVE_FILTER_CLASS = 'img-filters__button--active';

const FilterId = {
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const imgFilters = document.querySelector('.img-filters');
const defaultFilter = imgFilters.querySelector('#filter-default');
const randomFilter = imgFilters.querySelector('#filter-random');
const discussedFilter = imgFilters.querySelector('#filter-discussed');

const filters = [defaultFilter, randomFilter, discussedFilter];

const getRandomPhotos = (photos) => {
  const shuffledPhotos = [...photos];
  const count = Math.min(shuffledPhotos.length, RANDOM_PHOTOS_COUNT);

  for (let i = 0; i < count; i++) {
    const j = getRandomInteger(i, shuffledPhotos.length - 1);

    [shuffledPhotos[i], shuffledPhotos[j]] =
      [shuffledPhotos[j], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, count);
};

const getDiscussedPhotos = (photos) =>
  [...photos].sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);

const initFilters = (photos) => {
  const discussedPhotos = getDiscussedPhotos(photos);
  let activeFilter = defaultFilter;

  const getFilteredPhotos = (filterId) => {
    switch (filterId) {
      case FilterId.RANDOM:
        return getRandomPhotos(photos);

      case FilterId.DISCUSSED:
        return discussedPhotos;

      default:
        return photos;
    }
  };

  const onFilterChange = debounce((filterId) => {
    const filteredPhotos = getFilteredPhotos(filterId);

    removePictures();
    renderPictures(filteredPhotos);
  });

  const onFilterClick = (evt) => {
    const selectedFilter = evt.currentTarget;

    if (selectedFilter === activeFilter) {
      return;
    }

    activeFilter.classList.remove(ACTIVE_FILTER_CLASS);
    selectedFilter.classList.add(ACTIVE_FILTER_CLASS);
    activeFilter = selectedFilter;

    onFilterChange(selectedFilter.id);
  };

  filters.forEach((filter) => {
    filter.addEventListener('click', onFilterClick);
  });

  imgFilters.classList.remove('img-filters--inactive');
};

export {initFilters};
