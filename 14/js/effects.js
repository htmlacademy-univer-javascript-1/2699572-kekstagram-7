const effectsList = document.querySelector('.effects__list');
const previewImage = document.querySelector('.img-upload__preview img');

const effectLevel = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectLevelSlider = document.querySelector('.effect-level__slider');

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

let currentEffect = 'none';

const updateEffect = (value) => {
  const effect = EFFECTS[currentEffect];

  effectLevelValue.value = value;

  if (currentEffect === 'none') {
    previewImage.style.filter = '';
    return;
  }

  const formattedValue = Number(Number(value).toFixed(2));

  previewImage.style.filter =
    `${effect.filter}(${formattedValue}${effect.unit})`;
};

const onSliderUpdate = (values, handle) => {
  const value = Number(values[handle]);

  updateEffect(value);
};

const onEffectChange = (evt) => {
  const selectedEffect = evt.target.value;

  if (!EFFECTS[selectedEffect]) {
    return;
  }

  currentEffect = selectedEffect;

  const effect = EFFECTS[currentEffect];

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step
  });

  effectLevelSlider.noUiSlider.set(effect.max);

  if (currentEffect === 'none') {
    effectLevel.classList.add('hidden');
  } else {
    effectLevel.classList.remove('hidden');
  }
};

const resetEffects = () => {
  currentEffect = 'none';

  effectsList.querySelector('#effect-none').checked = true;

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: EFFECTS.none.min,
      max: EFFECTS.none.max
    },
    step: EFFECTS.none.step
  });

  effectLevelSlider.noUiSlider.set(EFFECTS.none.max);

  effectLevel.classList.add('hidden');
  previewImage.style.filter = '';
  effectLevelValue.value = EFFECTS.none.max;
};

const initEffects = () => {
  noUiSlider.create(effectLevelSlider, {
    range: {
      min: EFFECTS.none.min,
      max: EFFECTS.none.max
    },
    start: EFFECTS.none.max,
    step: EFFECTS.none.step,
    connect: 'lower'
  });

  effectLevelSlider.noUiSlider.on('update', onSliderUpdate);

  effectsList.addEventListener('change', onEffectChange);

  effectLevel.classList.add('hidden');

  resetEffects();
};

export {initEffects, resetEffects};
