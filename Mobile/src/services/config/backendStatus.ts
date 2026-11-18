type Listener = (unavailable: boolean) => void;

let listeners: Listener[] = [];
let isUnavailable = false;

export const setBackendUnavailable = (value: boolean) => {
  if (isUnavailable === value) return;
  isUnavailable = value;
  listeners.forEach((listener) => listener(value));
};

export const subscribeBackendStatus = (listener: Listener) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
};