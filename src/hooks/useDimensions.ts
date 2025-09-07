import {useState, useEffect} from 'react';
import {Dimensions} from 'react-native';
import {ScreenDimensions} from '../types';

// Hook do śledzenia wymiarów ekranu i orientacji
export const useDimensions = (): ScreenDimensions => {
  const [dimensions, setDimensions] = useState(() => {
    const {width, height} = Dimensions.get('window');
    return {
      width,
      height,
      isLandscape: width > height,
    };
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({window}) => {
      setDimensions({
        width: window.width,
        height: window.height,
        isLandscape: window.width > window.height,
      });
    });

    return () => subscription?.remove();
  }, []);

  return dimensions;
};
