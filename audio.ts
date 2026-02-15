
export const SOUNDS = {
  SUCCESS: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  FAIL: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3',
  OPEN_LESSON: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
  COMPLETE: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  WARNING: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  CLICK: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  POP: 'https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3',
  SELECT: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  NOTIFICATION: 'https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3',
  HINT: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'
};

const MUSIC_URLS = {
  intro: 'https://cdn.pixabay.com/audio/2022/03/15/audio_7314a5113d.mp3', // Calm ambient
  explanation: 'https://cdn.pixabay.com/audio/2022/03/10/audio_51d45464c0.mp3', // Focus beats
  activity: 'https://cdn.pixabay.com/audio/2022/02/07/audio_d0c6ff1101.mp3', // Upbeat tech
  assessment: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808d0537e.mp3' // Gentle piano
};

let bgMusic: HTMLAudioElement | null = null;
let currentMusicKey: string | null = null;

export const playSound = (soundUrl: string) => {
  try {
    const audio = new Audio(soundUrl);
    audio.volume = 0.2; 
    audio.play().catch(e => console.debug("Audio interaction required"));
  } catch (err) {
    console.error("Error playing sound", err);
  }
};

export const changeMusicForSection = (sectionKey: keyof typeof MUSIC_URLS) => {
  if (currentMusicKey === sectionKey) return;
  
  if (bgMusic) {
    bgMusic.pause();
    bgMusic = null;
  }

  bgMusic = new Audio(MUSIC_URLS[sectionKey]);
  bgMusic.loop = true;
  bgMusic.volume = 0.05; // Low volume for background
  currentMusicKey = sectionKey;

  bgMusic.play().catch(e => console.debug("Autoplay blocked, waiting for interaction"));
};

export const stopMusic = () => {
  if (bgMusic) {
    bgMusic.pause();
    bgMusic = null;
    currentMusicKey = null;
  }
};
