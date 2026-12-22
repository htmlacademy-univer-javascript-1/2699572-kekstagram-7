import {previewImage, uploadForm} from './upload-elements.js';

const EFFECTS = {
  none: {
    min: 0,
    max: 100,
    step: 1,
    unit: '',
    filter: ''
  },
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
    filter: 'grayscale'
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
    filter: 'sepia'
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
    filter: 'invert'
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px',
    filter: 'blur'
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    unit: '',
    filter: 'brightness'
  }
};

const DEFAULT_EFFECT = 'none';

const effectsList = uploadForm.querySelector('.effects__list');
const originalEffect = effectsList.querySelector('#effect-none');
const effectLevel = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelValue = uploadForm.querySelector('.effect-level__value');
const effectLevelSlider = uploadForm.querySelector('.effect-level__slider');

let currentEffect = DEFAULT_EFFECT;

const updateEffect = (value) => {
  const effect = EFFECTS[currentEffect];

  effectLevelValue.value = value;

  if (currentEffect === DEFAULT_EFFECT) {
    previewImage.style.filter = '';
    return;
  }

  const formattedValue = Number(value);

  previewImage.style.filter =
    `${effect.filter}(${formattedValue}${effect.unit})`;
};

const onSliderUpdate = (values, handle) => {
  const value = currentEffect === DEFAULT_EFFECT ? EFFECTS[DEFAULT_EFFECT].max : values[handle];

  updateEffect(value);
};

const setEffect = (effectName) => {
  currentEffect = effectName;
  const effect = EFFECTS[currentEffect];

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step
  });

  effectLevelSlider.noUiSlider.set(effect.max);

  effectLevel.classList.toggle('hidden', currentEffect === DEFAULT_EFFECT);
};

const onEffectChange = (evt) => {
  setEffect(evt.target.value);
};

const resetEffects = () => {
  originalEffect.checked = true;
  setEffect(DEFAULT_EFFECT);
  updateEffect(EFFECTS[DEFAULT_EFFECT].max);
};

const initEffects = () => {
  noUiSlider.create(effectLevelSlider, {
    range: {
      min: EFFECTS[DEFAULT_EFFECT].min,
      max: EFFECTS[DEFAULT_EFFECT].max
    },
    start: EFFECTS[DEFAULT_EFFECT].max,
    step: EFFECTS[DEFAULT_EFFECT].step,
    connect: 'lower'
  });

  resetEffects();
};

const addEffectListeners = () => {
  effectLevelSlider.noUiSlider.on('update.editor', onSliderUpdate);
  effectsList.addEventListener('change', onEffectChange);
};

const removeEffectListeners = () => {
  effectLevelSlider.noUiSlider.off('update.editor');
  effectsList.removeEventListener('change', onEffectChange);
};

export {initEffects, addEffectListeners, removeEffectListeners, resetEffects};
