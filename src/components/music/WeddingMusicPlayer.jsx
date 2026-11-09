import { useEffect, useRef, useState } from "react";
import {
  MdMusicNote,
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
import weddingMusic1 from "../../assets/ngay dau tien.mp3";
import weddingMusic2 from "../../assets/Ánh Nắng Của Anh.mp3";
import weddingMusic3 from "../../assets/le-duong.mp3";
import weddingMusic4 from "../../assets/Shane Filan  Beautiful In White.mp3";
import weddingMusic5 from "../../assets/Dan  Shay Justin Bieber.mp3";
import weddingMusic6 from "../../assets/ta la cua nhau.mp3";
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

export default function WeddingMusicPlayer() {
  const [isOpen, setIsOpen] = useState(true);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [isFirstPlaying, setIsFirstPlaying] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [analyser, setAnalyser] = useState(null);
  const [selectedSong, setSelectedSong] = useState(0);

  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const shouldPlayRef = useRef(false);
  const analyserRef = useRef(null);
  const audioContextRef = useRef(null);
  const isFirstPlayingRef = useRef(false);
  const current = songs[selectedSong];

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
    <div
      ref={containerRef}
      className="fixed bottom-5 left-3 z-50 sm:bottom-8 sm:left-6"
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

      {/* Main player */}
      <div
        className={`
          relative overflow-hidden
          border border-[#C9924D]/70
         bg-gradient-to-r from-[#FFF8EB] to-[#EAC99A]
          text-[#956323]
          ring-1 ring-white/70
         rounded-[2rem]
         shadow-lg
        `}
      >
        {/* Collapsed button */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Expand music player"
          aria-expanded={isOpen}
          className={`
            absolute z-20
            flex items-center justify-center
            transition-all duration-500

            ${isOpen ? "hidden" : "left-0 top-0 w-full h-full"}
          `}
        >
          <div className="flex flex-col items-center justify-center">
            <MdMusicNote size={isOpen ? 25 : 32} />

            {/* Mini music visualizer */}
            {/* {!isOpen && (
              <div className="mt-1 flex h-4 w-full items-end gap-[3px]">
                {[7, 13, 9, 16, 11, 14, 8].map((height, i) => (
                  <span
                    key={i}
                    className={`
                      w-[3px] rounded-full bg-[#C9924D]
                      origin-bottom
                      ${
                        playing
                          ? "animate-[pulse_0.6s_ease-in-out_infinite_alternate]"
                          : ""
                      }
                    `}
                    style={{
                      height,
                      animationDelay: `${i * 90}ms`,
                    }}
                  />
                ))}
              </div>
            )} */}
          </div>
        </button>

        {/* Expanded content */}
        <div>
          {/* Tablet and desktop layout */}
          <div
            className="
              h-full items-center
              gap-3
              grid
              xl:gap-5
              py-3 px-4
            "
          >
            <div className="grid gap-2">
              <div className="flex justify-between items-center gap-5">
                {/* Song details */}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-lg italic">
                    {current.title}
                  </p>
                  <p className="truncate text-xs">{current.artist}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlaylistOpen((v) => !v)}
                  aria-label="Toggle playlist"
                  className="
                shrink-0 rounded-xl
                bg-[#fbecd7] shadow
                cursor-pointer
                p-2
              "
                >
                  <MdQueueMusic size={22} />
                </button>
              </div>
              <div className="flex items-center gap-2">
                {progress}
                <span className="whitespace-nowrap text-center text-[10px] w-[3.5rem]">
                  {formatTime(time)} / {formatTime(duration)}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex shrink-0 items-center gap-1">{controls}</div>
              <div className="h-10 w-px bg-[#C9924D]/40" />
              {/* Volume: desktop */}
              <div className="hidden items-center gap-2 xl:flex w-[8rem]">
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
                  className="w-16 accent-[#C9924D]"
                  aria-label="Volume"
                />

                <span className="text-xs">{Math.round(volume * 100)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist */}
      {isOpen && playlistOpen && (
        <div
          className="
            absolute top-full left-0 mb-3
            w-[min(340px,calc(100vw-24px))]
            rounded-2xl
            border border-[#C9924D]/60
            bg-[#FFF8EB]/90
            p-2 shadow-xl backdrop-blur-xl
          "
        >
          {songs.map((song, i) => (
            <button
              key={song.src}
              type="button"
              onClick={() => selectSong(i)}
              className={`
                flex w-full flex-col rounded-xl
                px-4 py-2 text-left
                transition-colors hover:bg-[#EAC99A]/40
                ${i === index ? "bg-[#EAC99A]/30" : ""}
              `}
            >
              <span className="font-serif text-sm text-[#956323]">
                {song.title}
              </span>
              <span className="text-xs text-[#956323]/70">{song.artist}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
