import { useState, useEffect } from 'react';
import { Dimensions } from 'react-native';

/**
 * Custom hook for getting device dimensions and tablet detection
 */
export const useDeviceDimensions = () => {
  const [dimensions, setDimensions] = useState({
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions({
        width: window.width,
        height: window.height,
      });
    });

    return () => subscription?.remove();
  }, []);

  const isTablet = dimensions.width >= 768;

  return {
    width: dimensions.width,
    height: dimensions.height,
    isTablet,
  };
};
