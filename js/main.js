import {createPhoto} from './data.js';
import {renderPictures} from './render-pictures.js';
import {initForm} from './form.js';
import {initScale} from './scale.js';
import {initEffects} from './effects.js';

const PHOTO_COUNT = 25;

const photos = [];

for (let i = 1; i <= PHOTO_COUNT; i++) {
  photos.push(createPhoto(i));
}

renderPictures(photos);
initScale();
initEffects();
initForm();
