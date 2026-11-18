type Listener = (unavailable: boolean) => void;

let listeners: Listener[] = [];
let isUnavailable = false;

export const isBackendUnavailable = () => isUnavailable;

export const setBackendUnavailable = (value: boolean) => {
  // Si ya se cayó una vez, no permitimos volver a habilitarlo sin reiniciar la app
  if (isUnavailable || !value) return;

  isUnavailable = true;
  listeners.forEach((listener) => listener(true));
};

export const subscribeBackendStatus = (listener: Listener) => {
  if (isUnavailable) {
    listener(true);
  }
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
};