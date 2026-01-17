import { useCallback } from 'react';

export const useFormatCurrency = () => {
  const format = useCallback((amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }, []);

  return format;
};