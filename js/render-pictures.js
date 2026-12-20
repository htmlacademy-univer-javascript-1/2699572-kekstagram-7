import {openBigPicture} from './big-picture.js';

const pictureTemplate = document.querySelector('#picture').content;
const picturesContainer = document.querySelector('.pictures');

let renderedPictures = [];

const createPicture = (photo) => {
  const picture = pictureTemplate.firstElementChild.cloneNode(true);
  const img = picture.querySelector('.picture__img');
  const likes = picture.querySelector('.picture__likes');
  const comments = picture.querySelector('.picture__comments');

  img.src = photo.url;
  img.alt = photo.description;

  likes.textContent = photo.likes;
  comments.textContent = photo.comments.length;

  const onPictureClick = (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  };

  picture.addEventListener('click', onPictureClick);

  return picture;
};

const renderPictures = (photos) => {
  renderedPictures = photos.map(createPicture);
  const fragment = document.createDocumentFragment();
  fragment.append(...renderedPictures);
  picturesContainer.append(fragment);
};

const removePictures = () => {
  renderedPictures.forEach((picture) => picture.remove());
  renderedPictures = [];
};

export {renderPictures, removePictures};
