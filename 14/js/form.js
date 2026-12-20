import {resetScale} from './scale.js';
import {resetEffects} from './effects.js';
import {sendData} from './api.js';
import {isEscapeKey} from './util.js';

const MAX_HASHTAGS_COUNT = 5;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;

const imgUploadForm = document.querySelector('.img-upload__form');
const fileInput = imgUploadForm.querySelector('.img-upload__input');
const imgUploadOverlay = imgUploadForm.querySelector('.img-upload__overlay');
const cancelButton = imgUploadForm.querySelector('.img-upload__cancel');
const submitButton = imgUploadForm.querySelector('.img-upload__submit');

const previewImage = imgUploadForm.querySelector('.img-upload__preview img');
const effectPreviews = imgUploadForm.querySelectorAll('.effects__preview');
const defaultPreviewSrc = previewImage.src;

const hashtagsField = imgUploadForm.querySelector('.text__hashtags');

const successTemplate = document.querySelector('#success');
const errorTemplate = document.querySelector('#error');

let currentObjectUrl = null;

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const isHashtagsValid = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => HASHTAG_PATTERN.test(hashtag));
};

const isHashtagsCountValid = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.length <= MAX_HASHTAGS_COUNT;
};

const isHashtagsUnique = (value) => {
  const hashtags = getHashtags(value);
  const hashtagsInLowerCase = hashtags.map((hashtag) => hashtag.toLowerCase());

  return hashtagsInLowerCase.every(
    (hashtag, index) => hashtagsInLowerCase.indexOf(hashtag) === index
  );
};

const pristine = new Pristine(imgUploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'text__error',
});

pristine.addValidator(
  hashtagsField,
  isHashtagsValid,
  'Хэш-тег должен начинаться с # и содержать только буквы и цифры (до 20 символов).',
  3,
  false
);

pristine.addValidator(
  hashtagsField,
  isHashtagsCountValid,
  'Нельзя указать больше пяти хэш-тегов.',
  2,
  false
);

pristine.addValidator(
  hashtagsField,
  isHashtagsUnique,
  'Хэш-теги не должны повторяться.',
  1,
  false
);

const setPreviewImage = (file) => {
  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
  }

  currentObjectUrl = URL.createObjectURL(file);

  previewImage.src = currentObjectUrl;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${currentObjectUrl}")`;
  });
};

const resetPreviewImage = () => {
  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = null;
  }

  previewImage.src = defaultPreviewSrc;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.removeProperty('background-image');
  });
};

const openUploadForm = () => {
  imgUploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

const resetUploadForm = () => {
  imgUploadForm.reset();
  fileInput.value = '';

  resetPreviewImage();
  pristine.reset();
  resetScale();
  resetEffects();
};

const closeUploadForm = () => {
  imgUploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  resetUploadForm();

  document.removeEventListener('keydown', onDocumentKeydown);
};

function closeMessage() {
  const message = document.querySelector('.success, .error');

  if (message) {
    message.remove();
  }

  document.removeEventListener('keydown', onMessageKeydown);
}

const showMessage = (template, buttonClass) => {
  const messageElement = template.content.cloneNode(true);
  const message = messageElement.querySelector('section');
  const messageButton = message.querySelector(buttonClass);

  document.body.append(message);
  message.style.zIndex = '100';

  const onMessageClick = (evt) => {
    if (evt.target === message || evt.target === messageButton) {
      closeMessage();
      message.removeEventListener('click', onMessageClick);
    }
  };

  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onMessageKeydown);
};

const showSuccessMessage = () => {
  showMessage(successTemplate, '.success__button');
};

const showErrorMessage = () => {
  showMessage(errorTemplate, '.error__button');
};

const blockSubmitButton = () => {
  submitButton.disabled = true;
  submitButton.textContent = 'Публикую...';
};

const unblockSubmitButton = () => {
  submitButton.disabled = false;
  submitButton.textContent = 'Опубликовать';
};

function onMessageKeydown(evt) {
  if (isEscapeKey(evt)) {
    closeMessage();
  }
}

function onFileInputChange() {
  const file = fileInput.files[0];
  if (file) {
    setPreviewImage(file);
    openUploadForm();
  }
}

function onCancelButtonClick(evt) {
  evt.preventDefault();
  closeUploadForm();
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    const isTextFieldFocused = document.activeElement.matches(
      '.text__hashtags, .text__description'
    );

    const isMessageOpen = document.querySelector('.success, .error');

    if (isTextFieldFocused || isMessageOpen) {
      return;
    }

    closeUploadForm();
  }
}

function onUploadFormSubmit(evt) {
  evt.preventDefault();
  const isValid = pristine.validate();

  if (!isValid) {
    return;
  }

  blockSubmitButton();

  const formData = new FormData(imgUploadForm);

  sendData(formData)
    .then(() => {
      closeUploadForm();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(() => {
      unblockSubmitButton();
    });
}

const initForm = () => {
  fileInput.addEventListener('change', onFileInputChange);
  cancelButton.addEventListener('click', onCancelButtonClick);

  imgUploadForm.addEventListener('submit', onUploadFormSubmit);
};

export {initForm};
