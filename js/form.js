import {addScaleListeners, removeScaleListeners, resetScale} from './scale.js';
import {addEffectListeners, removeEffectListeners, resetEffects} from './effects.js';
import {uploadForm, previewImage} from './upload-elements.js';
import {sendData} from './api.js';
import {isEscapeKey} from './util.js';

const MAX_HASHTAGS_COUNT = 5;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;
const SUBMIT_BUTTON_TEXT = 'Опубликовать';
const SUBMITTING_BUTTON_TEXT = 'Публикую...';

const fileInput = uploadForm.querySelector('.img-upload__input');
const imgUploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const effectPreviews = uploadForm.querySelectorAll('.effects__preview');
const defaultPreviewSrc = previewImage.src;

const hashtagsField = uploadForm.querySelector('.text__hashtags');
const descriptionField = uploadForm.querySelector('.text__description');

const successTemplate = document.querySelector('#success');
const errorTemplate = document.querySelector('#error');

let currentObjectUrl = null;
let activeMessage = null;
let activeMessageButton = null;
let lastHashtagsValue;
let cachedHashtags = [];

const getHashtags = (value) => {
  if (value !== lastHashtagsValue) {
    cachedHashtags = value.toLowerCase().match(/\S+/g) || [];
    lastHashtagsValue = value;
  }

  return cachedHashtags;
};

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
  return new Set(hashtags).size === hashtags.length;
};

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'text__error',
}, false);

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

pristine.addValidator(
  descriptionField,
  (value) => value.length <= MAX_DESCRIPTION_LENGTH,
  'Комментарий не должен превышать 140 символов.'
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
  cancelButton.addEventListener('click', onCancelButtonClick);
  uploadForm.addEventListener('submit', onUploadFormSubmit);
  uploadForm.addEventListener('input', onTextInput);
  addScaleListeners();
  addEffectListeners();
};

const resetUploadForm = () => {
  uploadForm.reset();
  fileInput.value = '';

  resetPreviewImage();
  pristine.reset();
  resetScale();
  resetEffects();
};

const closeUploadForm = () => {
  imgUploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButton.removeEventListener('click', onCancelButtonClick);
  uploadForm.removeEventListener('submit', onUploadFormSubmit);
  uploadForm.removeEventListener('input', onTextInput);
  removeScaleListeners();
  removeEffectListeners();
  resetUploadForm();
};

function closeMessage() {
  activeMessage.removeEventListener('click', onMessageClick);
  document.removeEventListener('keydown', onMessageKeydown);
  activeMessage.remove();
  activeMessage = null;
  activeMessageButton = null;
}

function onMessageClick(evt) {
  if (evt.target === activeMessage || evt.target === activeMessageButton) {
    closeMessage();
  }
}

const showMessage = (template, buttonClass) => {
  activeMessage = template.content.firstElementChild.cloneNode(true);
  activeMessageButton = activeMessage.querySelector(buttonClass);

  activeMessage.addEventListener('click', onMessageClick);
  document.body.append(activeMessage);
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
  submitButton.textContent = SUBMITTING_BUTTON_TEXT;
};

const unblockSubmitButton = () => {
  submitButton.disabled = false;
  submitButton.textContent = SUBMIT_BUTTON_TEXT;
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
    const isTextFieldFocused = document.activeElement === hashtagsField ||
      document.activeElement === descriptionField;

    if (isTextFieldFocused || activeMessage) {
      return;
    }

    closeUploadForm();
  }
}

function onTextInput(evt) {
  if (evt.target === hashtagsField || evt.target === descriptionField) {
    pristine.validate(evt.target);
  }
}

function onUploadFormSubmit(evt) {
  evt.preventDefault();
  const isValid = pristine.validate();

  if (!isValid) {
    return;
  }

  blockSubmitButton();

  const formData = new FormData(uploadForm);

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
};

export {initForm};
