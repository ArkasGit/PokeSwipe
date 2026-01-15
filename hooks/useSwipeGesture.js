import { useCallback, useEffect } from 'react';
import { useSharedValue, useAnimatedStyle, withSpring, withTiming, runOnJS } from 'react-native-reanimated';
import { Gesture } from 'react-native-gesture-handler';

const SWIPE_THRESHOLD = 120;
const ROTATION_MAX = 15;

/**
 * Custom hook for managing swipe gesture and card animations
 */
export const useSwipeGesture = (currentPokemon, onSwipeComplete) => {
  const isGestureActive = useSharedValue(false);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const rotation = useSharedValue(0);
  const opacity = useSharedValue(1);

  const resetCard = useCallback(() => {
    translateX.value = withSpring(0);
    translateY.value = withSpring(0);
    rotation.value = withSpring(0);
    opacity.value = withTiming(1);
    isGestureActive.value = false;
  }, [translateX, translateY, rotation, opacity, isGestureActive]);

  const handleSwipe = useCallback((direction) => {
    isGestureActive.value = false;
    const finalX = direction === 'right' ? 500 : -500;
    translateX.value = withTiming(finalX, { duration: 300 });
    opacity.value = withTiming(0, { duration: 300 }, () => {
      runOnJS(onSwipeComplete)(direction);
    });
  }, [translateX, opacity, isGestureActive, onSwipeComplete]);

  // Reset card when currentPokemon changes (only if gesture is not active)
  useEffect(() => {
    if (currentPokemon && !isGestureActive.value) {
      translateX.value = 0;
      translateY.value = 0;
      rotation.value = 0;
      opacity.value = 1;
    }
  }, [currentPokemon, isGestureActive, translateX, translateY, rotation, opacity]);

  // Reset card when setting new current Pokemon with animation
  const resetCardOnNewPokemon = useCallback(() => {
    if (!isGestureActive.value) {
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
      rotation.value = withSpring(0);
      opacity.value = withTiming(1, { duration: 200 });
    }
  }, [isGestureActive, translateX, translateY, rotation, opacity]);

  const animatedCardStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        {
          rotate: `${rotation.value}deg`,
        },
      ],
      opacity: opacity.value,
    };
  });

  const likeOpacity = useAnimatedStyle(() => {
    const opacity = translateX.value > 0 ? Math.min(translateX.value / 100, 1) : 0;
    return { opacity };
  });

  const dislikeOpacity = useAnimatedStyle(() => {
    const opacity = translateX.value < 0 ? Math.min(Math.abs(translateX.value) / 100, 1) : 0;
    return { opacity };
  });

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      'worklet';
      isGestureActive.value = true;
    })
    .onUpdate((event) => {
      'worklet';
      translateX.value = event.translationX;
      translateY.value = event.translationY;
      rotation.value = (event.translationX / SWIPE_THRESHOLD) * ROTATION_MAX;
    })
    .onEnd((event) => {
      'worklet';
      const absX = Math.abs(event.translationX);
      const absY = Math.abs(event.translationY);

      if (absX > SWIPE_THRESHOLD || absY > SWIPE_THRESHOLD) {
        const direction = event.translationX > 0 ? 'right' : 'left';
        runOnJS(handleSwipe)(direction);
      } else {
        runOnJS(resetCard)();
      }
    })
    .onFinalize(() => {
      'worklet';
      // Ensure we reset the flag even if gesture is cancelled
      isGestureActive.value = false;
    });

  return {
    panGesture,
    translateX,
    translateY,
    rotation,
    opacity,
    isGestureActive,
    resetCard,
    resetCardOnNewPokemon,
    handleSwipe,
    animatedCardStyle,
    likeOpacity,
    dislikeOpacity,
  };
};
