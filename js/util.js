const DEFAULT_DEBOUNCE_DELAY = 500;

export const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  const result = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);
};

export const isEscapeKey = (evt) => evt.key === 'Escape';

export const debounce = (callback, timeoutDelay = DEFAULT_DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...parameters) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      callback(...parameters);
    }, timeoutDelay);
  };
};
