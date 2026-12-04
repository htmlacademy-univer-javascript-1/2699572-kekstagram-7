const MAX_HASHTAGS_COUNT = 5;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;

const imgUploadForm = document.querySelector('.img-upload__form');
const fileInput = imgUploadForm.querySelector('.img-upload__input');
const imgUploadOverlay = imgUploadForm.querySelector('.img-upload__overlay');
const cancelButton = imgUploadForm.querySelector('.img-upload__cancel');

const hashtagsField = imgUploadForm.querySelector('.text__hashtags');
const commentField = imgUploadForm.querySelector('.text__description');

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

const openUploadForm = () => {
  imgUploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

const resetUploadForm = () => {
  imgUploadForm.reset();
  fileInput.value = '';

  pristine.reset();
};

const closeUploadForm = () => {
  imgUploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  resetUploadForm();

  document.removeEventListener('keydown', onDocumentKeydown);
};

function onFileInputChange() {
  if (fileInput.files.length > 0) {
    openUploadForm();
  }
}

function onCancelButtonClick(evt) {
  evt.preventDefault();
  closeUploadForm();
}

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeUploadForm();
  }
}

function onTextFieldKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
}

function onUploadFormSubmit(evt) {
  const isValid = pristine.validate();

  if (!isValid) {
    evt.preventDefault();
  }
}

const initForm = () => {
  fileInput.addEventListener('change', onFileInputChange);
  cancelButton.addEventListener('click', onCancelButtonClick);

  hashtagsField.addEventListener('keydown', onTextFieldKeydown);
  commentField.addEventListener('keydown', onTextFieldKeydown);

  imgUploadForm.addEventListener('submit', onUploadFormSubmit);
};

export {initForm};
