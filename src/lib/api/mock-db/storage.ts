const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function withDelay<T>(data: T, ms = 300): Promise<T> {
  await delay(ms);
  if (Math.random() < 0.05) {
    // 5% chance to fail
    throw new Error('Simulated network error.');
  }
  return data;
}

const isServer = typeof window === 'undefined';

export function getFromStorage<T>(key: string, defaultValue: T): T {
  if (isServer) {
    return defaultValue;
  }
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage for key "${key}"`, error);
    return defaultValue;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  if (isServer) {
    return;
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage for key "${key}"`, error);
  }
}
