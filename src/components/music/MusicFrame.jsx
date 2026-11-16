import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MusicButtonBorder from "../../images/MusicButtonBorder.png";
import borderLeaf from "../../images/MusicButtonFlower.png";
import {
  MdMusicOff,
  MdPause,
  MdPlayArrow,
  MdQueueMusic,
  MdRepeat,
  MdShuffle,
  MdSkipNext,
  MdSkipPrevious,
  MdVolumeOff,
  MdVolumeUp,
  MdClose,
} from "react-icons/md";
import { IoVolumeMute } from "react-icons/io5";
import { PiMusicNoteFill } from "react-icons/pi";

import weddingMusic1 from "../../assets/ngay dau tien.mp3";
import weddingMusic2 from "../../assets/Ánh Nắng Của Anh.mp3";
import weddingMusic3 from "../../assets/le-duong.mp3";
import weddingMusic4 from "../../assets/Shane Filan  Beautiful In White.mp3";
import weddingMusic5 from "../../assets/Dan  Shay Justin Bieber.mp3";
import weddingMusic6 from "../../assets/ta la cua nhau.mp3";
import MusicVisualizer from "./MusicVisualizer";
const songs = [
  {
    id: 1,
    title: "Lễ Đường",
    artist: "Kai Đinh",
    src: weddingMusic3,
  },
  {
    id: 2,
    title: "Ánh Nắng Của Anh",
    artist: "Đức Phúc",
    src: weddingMusic2,
  },
  {
    id: 3,
    title: "Ngày Đầu Tiên",
    artist: "Đức Phúc",
    src: weddingMusic1,
  },
  {
    id: 4,
    title: "Beautiful In White",
    artist: "Shane Filan",
    src: weddingMusic4,
  },
  {
    id: 5,
    title: "Ta là của nhau",
    artist: "Đông Nhi, Ông Cao Thắng",
    src: weddingMusic6,
  },
  {
    id: 6,
    title: "10,000 hours",
    artist: "Dan + Shay, Justin Bieber",
    src: weddingMusic5,
  },
];
const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
};
const iconButton =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 hover:bg-[#C9924D]/15 active:scale-90";

const contentVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.4,
      duration: 0.45,
      ease: "easeOut",
      staggerChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.1,
    transition: {
      duration: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 10,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.4,
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

export default function MusicFrame() {
  const [isOpen, setIsOpen] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [analyser, setAnalyser] = useState(null);
  const [selectedSong, setSelectedSong] = useState(5);

  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const shouldPlayRef = useRef(false);
  const analyserRef = useRef(null);
  const audioContextRef = useRef(null);
  const isFirstPlayingRef = useRef(false);
  const playListRef = useRef(null);
  const playListButtonRef = useRef(null);
  const current = songs[selectedSong];
  useEffect(() => {
    if (!isOpen && !playlistOpen) return;

    const handleClickOutside = (event) => {
      const target = event.target;

      // Click outside music player
      if (
        isOpen &&
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        setIsOpen(false);
        setPlaylistOpen(false);
        return;
      }

      // Click outside playlist
      if (
        playlistOpen &&
        playListRef.current &&
        !playListRef.current.contains(target)
      ) {
        setPlaylistOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      // Close playlist first
      if (playlistOpen) {
        setPlaylistOpen(false);
      } else if (isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [playlistOpen, isOpen]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;

    const cleanup = () => {
      document.removeEventListener("pointerdown", firstPlay);
      document.removeEventListener("keydown", firstPlay);
    };

    const firstPlay = () => {
      if (isFirstPlayingRef.current) return;

      // Mark as handled immediately
      isFirstPlayingRef.current = true;

      // Remove listeners before starting playback
      cleanup();

      // Only start if audio is paused
      if (audio.paused) {
        void togglePlay();
      }
    };

    // Wait for first user interaction if autoplay is blocked
    document.addEventListener("pointerdown", firstPlay);
    document.addEventListener("keydown", firstPlay);

    return () => {
      audio.pause();
      cleanup();

      if (audioContextRef.current) {
        void audioContextRef.current.close().catch(() => {});
        audioContextRef.current = null;
      }
    };
  }, []);

  const setupAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audioContextRef.current) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      const context = new AudioContextClass();
      const source = context.createMediaElementSource(audio);
      const analyserNode = context.createAnalyser();

      analyserNode.fftSize = 512;
      analyserNode.smoothingTimeConstant = 0.8;

      source.connect(analyserNode);
      analyserNode.connect(context.destination);

      audioContextRef.current = context;
      analyserRef.current = analyserNode;

      setAnalyser(analyserNode);
    }

    if (audioContextRef.current.state === "suspended") {
      await audioContextRef.current.resume();
    }
  };

  const toggleSetVolume = (volumeVal) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volumeVal;
    setVolume(volumeVal);
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await setupAudio();
      await audio.play();
    } catch (error) {
      console.error("Music playback failed:", error);
    }
  };
  const selectSong = async (index) => {
    const audio = audioRef.current;
    if (!audio || index === selectedSong) return;
    const wasPlaying = !audio.paused;

    audio.pause();
    audio.src = songs[index].src;
    audio.load();

    setSelectedSong(index);
    setPlaylistOpen(false);
    if (wasPlaying) {
      try {
        await setupAudio();
        await audio.play();
      } catch (error) {
        console.error("Song playback failed:", error);
      }
    }
  };

  const playNextSong = async () => {
    // Move to next song, or return to first song
    const nextIndex = shuffle
      ? (selectedSong + 1 + Math.floor(Math.random() * (songs.length - 1))) %
        songs.length
      : (selectedSong + 1) % songs.length;
    await loadAudio(nextIndex);
  };

  const playPrevSong = async () => {
    const prevIndex = shuffle
      ? (selectedSong + 1 + Math.floor(Math.random() * (songs.length - 1))) %
        songs.length
      : (selectedSong - 1 + songs.length) % songs.length;

    await loadAudio(prevIndex);
  };

  const loadAudio = async (index) => {
    const audio = audioRef.current;
    if (!audio) return;
    setSelectedSong(index);

    audio.src = songs[index].src;
    audio.load();

    try {
      await setupAudio();
      await audio.play();
    } catch (error) {
      console.error("Failed to play song:", error);
    }
  };

  const seek = (event) => {
    const value = Number(event.target.value);

    if (audioRef.current) {
      audioRef.current.currentTime = value;
      setTime(value);
    }
  };

  const progress = (
    <input
      type="range"
      min="0"
      max={duration || 100}
      step="0.1"
      value={time}
      onChange={seek}
      aria-label="Song progress"
      className="h-1 min-w-0 flex-1 cursor-pointer accent-[#C9924D]"
    />
  );

  const controls = (
    <>
      <button
        type="button"
        onClick={() => setShuffle((v) => !v)}
        aria-label="Shuffle"
        aria-pressed={shuffle}
        className={`${iconButton} ${shuffle ? "text-[#C9924D]  inset-shadow-sm inset-shadow-[#C9924D]" : "shadow-sm shadow-gray-400"}`}
      >
        <MdShuffle size={21} />
      </button>

      <button
        type="button"
        onClick={playPrevSong}
        aria-label="Previous song"
        className={iconButton}
      >
        <MdSkipPrevious size={26} />
      </button>

      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "Pause" : "Play"}
        className="
          flex h-12 w-12 shrink-0 items-center justify-center
          rounded-full bg-gradient-to-b
          from-[#E6B36D] to-[#A96D20]
          text-white shadow-[0_4px_12px_rgba(169,109,32,0.3)]
          transition-transform duration-200
          hover:scale-105 active:scale-95
        "
      >
        {playing ? <MdPause size={28} /> : <MdPlayArrow size={28} />}
      </button>

      <button
        type="button"
        onClick={playNextSong}
        aria-label="Next song"
        className={iconButton}
      >
        <MdSkipNext size={26} />
      </button>

      <button
        type="button"
        onClick={() => setRepeat((v) => !v)}
        aria-label="Repeat current song"
        aria-pressed={repeat}
        className={`${iconButton} ${repeat ? "text-[#C9924D] inset-shadow-sm inset-shadow-[#C9924D]" : "shadow-sm shadow-gray-400"}`}
      >
        <MdRepeat size={21} />
      </button>
    </>
  );
  return (
    <div className="fixed bottom-1 left-1 md:bottom-8 md:left-8 z-50">
      <motion.div
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={{
          closed: {
            width: 60,
            height: 60,
            borderRadius: 999,
          },
          open: {
            borderRadius: 20,
            width: "min(430px, calc(100vw - 10px))",
            height: 180,
          },
        }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 25,
          mass: 0.9,
        }}
        className={`
            relative
        overflow-visible
         border-2 border-[#C9924D]/70
         bg-gradient-to-r from-[#FFF8EB] to-[#EAC99A]
          text-[#956323]
          ring-1 ring-white/70
         rounded-[2rem]
         shadow-lg
        `}
        style={{
          // Animate size using CSS responsive values
          transitionProperty: "width, height",
          transitionDuration: "650ms",
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        ref={containerRef}
      >
        <audio
          ref={audioRef}
          preload="auto"
          autoPlay
          src={current.src}
          onPlay={(e) => {
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration);
          }}
          onEnded={async () =>
            repeat ? await loadAudio(selectedSong) : await playNextSong()
          }
        />

        {/* Open button */}
        <AnimatePresence mode="wait">
          {!isOpen && (
            <motion.button
              key="open"
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 0.5,
                transition: { duration: 0.15 },
              }}
              className="
                absolute
                inset-0
                flex cursor-pointer
                items-center justify-center
                text-[#956323]
              "
              aria-label="Open music player"
            >
              <img
                src={borderLeaf}
                alt=""
                className="absolute w-[2.4rem] -left-5 top-5 z-10"
              />
              {volume === 0 ? (
                <IoVolumeMute size={20} />
              ) : playing ? (
                <div className="relative flex flex-col w-full h-full items-center justify-center">
                  <PiMusicNoteFill size={20} />
                  <div class="w-[70%] h-[40%]">
                    <MusicVisualizer
                      analyser={analyser}
                      isPlaying={playing}
                      barCount={8}
                    />
                  </div>
                </div>
              ) : (
                <MdMusicOff size={20} />
              )}
            </motion.button>
          )}
        </AnimatePresence>

        {/* Close button */}
        <AnimatePresence>
          {isOpen && (
            <motion.button
              key="close"
              type="button"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.2, delay: 0.15 }}
              className="
                absolute left-2 top-2 z-10
                flex h-8 w-8
                cursor-pointer items-center justify-center
                rounded-full
                text-[#f8f4f0]
                transition-colors
                bg-[#EAC99A]
                hover:bg-[#C9924D]/15
              "
              aria-label="Close music player"
            >
              <MdClose size={22} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Empty space for future music controls */}
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.div
              layout
              key="music-content"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="
                      h-full items-center
                      gap-3
                      grid
                      xl:gap-5
                      py-3 px-4
                    "
            >
              <motion.div variants={itemVariants} className="grid gap-2">
                <div className="flex justify-between items-center gap-5 ml-8">
                  {/* Song details */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-lg italic">
                      {current.title}
                    </p>
                    <p className="truncate text-xs">{current.artist}</p>
                  </div>
                  <div
                    onClick={() => {
                      if (playlistOpen) return;
                      setPlaylistOpen((v) => !v);
                    }}
                    aria-label="Toggle playlist"
                    className="
                          relative
                        shrink-0 rounded-xl
                        bg-[#fbecd7] shadow
                        cursor-pointer
                        p-2
                      "
                  >
                    <MdQueueMusic size={22} />
                    {/* Playlist */}
                    {playlistOpen && (
                      <div ref={playListRef}>
                        <SongPlaylist
                          selectedSong={selectedSong}
                          selectSong={async (val) => await selectSong(val)}
                          isPlaying={playing}
                          setPlaylistOpen={() => {
                            setPlaylistOpen(false);
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 ">
                  {progress}
                  <span className="whitespace-nowrap text-center text-[10px] w-[3.5rem]">
                    {formatTime(time)} / {formatTime(duration)}
                  </span>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex gap-3 ">
                <div className="flex justify-between items-center gap-1 w-full">
                  {controls}
                </div>
                <div className="h-10 w-px bg-[#C9924D]/40 hidden md:block " />
                {/* Volume: desktop */}
                <div className="md:flex hidden items-center gap-1 w-[8rem]">
                  <button
                    type="button"
                    onClick={() => toggleSetVolume(volume === 0 ? 0.65 : 0)}
                    aria-label="Mute or unmute"
                  >
                    {volume === 0 ? (
                      <MdVolumeOff size={21} />
                    ) : (
                      <MdVolumeUp size={21} />
                    )}
                  </button>

                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => toggleSetVolume(Number(e.target.value))}
                    className="w-[4rem] accent-[#C9924D]"
                    aria-label="Volume"
                  />

                  <span className="text-xs w-[1.6rem] text-center">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function SongPlaylist({
  selectedSong = 0,
  selectSong,
  isPlaying = true,
  setPlaylistOpen,
}) {
  return (
    <div
      className="
                wedding-scrollbar
                absolute right-0 -top-[8rem]
                w-[min(270px,calc(100vw-90px))]
                rounded-2xl border border-[#C9924D]
               bg-gradient-to-r from-[#FFF8EB] to-[#EAC99A] p-3
                shadow-xl backdrop-blur-xl
              "
    >
      <div className="flex justify-between">
        <div className="mb-3 flex items-center gap-2 px-2 text-sm text-[#956323]">
          <MdQueueMusic size={20} />
          Playlist ({songs.length} Songs)
        </div>
        <MdClose
          size={20}
          onClick={() => {
            setPlaylistOpen(false);
          }}
        />
      </div>

      <div className="max-h-56 space-y-1 overflow-y-auto">
        {songs.map((song, i) => (
          <button
            key={song.src}
            onClick={() => selectSong(i)}
            className={`
                      flex w-full items-center gap-3
                      rounded-xl px-3 py-2 text-left
                      transition-colors
                      ${i === selectedSong ? "bg-[#e7d0b0]" : "hover:bg-[#F5E6D0]"}
                    `}
          >
            <span className="text-[#B9823D]">
              {i === selectedSong && isPlaying ? (
                "♫"
              ) : (
                <MdPlayArrow size={20} />
              )}
            </span>

            <div className="min-w-0 flex-1 border-b border-[#ecc59c]">
              <p className="truncate font-serif text-sm text-[#80501F]">
                {song.title}
              </p>
              <p className="truncate text-xs text-[#A47C50]">{song.artist}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
