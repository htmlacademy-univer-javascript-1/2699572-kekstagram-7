import {isEscapeKey} from './util.js';

const COMMENTS_STEP = 5;

const bigPicture = document.querySelector('.big-picture');

const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialCaption = bigPicture.querySelector('.social__caption');

const socialComments = bigPicture.querySelector('.social__comments');
const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

const bigPictureCancel = bigPicture.querySelector('.big-picture__cancel');

const commentTemplate = socialComments.querySelector('.social__comment');

let currentComments = [];
let shownComments = 0;

const createCommentElement = (comment) => {
  const commentElement = commentTemplate.cloneNode(true);

  const commentImg = commentElement.querySelector('.social__picture');
  const commentText = commentElement.querySelector('.social__text');

  commentImg.src = comment.avatar;
  commentImg.alt = comment.name;

  commentText.textContent = comment.message;

  return commentElement;
};

const updateCommentsCount = () => {
  socialCommentCount.firstChild.textContent = `${shownComments} из `;
  commentsCount.textContent = currentComments.length;
};

const renderComments = () => {
  const nextComments = currentComments.slice(
    shownComments,
    shownComments + COMMENTS_STEP
  );

  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  socialComments.append(fragment);

  shownComments += nextComments.length;

  updateCommentsCount();

  commentsLoader.classList.toggle(
    'hidden',
    shownComments >= currentComments.length
  );
};

function onCommentsLoaderClick() {
  renderComments();
}

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  bigPictureCancel.removeEventListener('click', onBigPictureCancelClick);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
}

function onBigPictureCancelClick(evt) {
  evt.preventDefault();
  closeBigPicture();
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    closeBigPicture();
  }
}

const openBigPicture = (photo) => {
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;

  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  currentComments = photo.comments;
  shownComments = 0;

  socialComments.textContent = '';

  renderComments();

  socialCommentCount.classList.remove('hidden');

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  bigPictureCancel.addEventListener('click', onBigPictureCancelClick);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
};

export {openBigPicture};
