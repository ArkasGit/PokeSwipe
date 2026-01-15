import { useMemo } from 'react';
import { useDeviceDimensions } from './useDeviceDimensions';

/**
 * Custom hook for calculating card shadow configuration
 */
export const useCardShadow = (isDarkMode) => {
  const { width: screenWidth, height: screenHeight, isTablet } = useDeviceDimensions();
  
  const shadowConfig = useMemo(() => {
    const cardWidth = isTablet ? screenWidth : screenWidth - 32; // Account for padding on phones only
    
    // Calculate card height as percentage of screen height
    // cardWrapper is 90% height, cardInnerWrapper is 90% of that, card is 100% of cardInnerWrapper
    // So card height = 90% * 90% * 100% = 81% of screen height
    const cardHeightPercentage = 0.71; // 71% of screen height
    const cardHeight = screenHeight * cardHeightPercentage;
    
    return {
      width: cardWidth,
      height: cardHeight,
      color: isDarkMode ? '#000000' : '#000000',
      border: 3,
      radius: 20,
      opacity: isDarkMode ? 0.15 : 0.1,
      x: 0,
      y: 3,
      style: { marginHorizontal: 0 },
    };
  }, [isDarkMode, screenWidth, screenHeight, isTablet]);

  return shadowConfig;
};
