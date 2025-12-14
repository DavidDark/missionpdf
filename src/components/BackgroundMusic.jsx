import React, { useEffect } from 'react';
import useSound from 'use-sound';
import backgroundMusic from '../assets/ThemeShop.mp3'; 

const AppBackgroundMusic = () => {
  const [play, { stop }] = useSound(backgroundMusic, { loop: true, volume: 0.5 });

  useEffect(() => {
    play();
    return () => stop();
  }, [play, stop]);

  return null;
};

export default AppBackgroundMusic;
