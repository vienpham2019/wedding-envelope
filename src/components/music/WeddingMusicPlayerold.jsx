import { useEffect, useRef, useState } from "react";
import {
  MdMusicNote,
  MdPlayArrow,
  MdPause,
  MdSkipNext,
  MdSkipPrevious,
  MdVolumeUp,
  MdVolumeOff,
  MdQueueMusic,
  MdShuffle,
  MdRepeat,
} from "react-icons/md";

const songs = [
  {
    title: "Beautiful in White",
    artist: "Shane Filan",
    src: "/music/beautiful-in-white.mp3",
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    src: "/music/perfect.mp3",
  },
  {
    title: "A Thousand Years",
    artist: "Christina Perri",
    src: "/music/a-thousand-years.mp3",
  },
  {
    title: "Until I Found You",
    artist: "Stephen Sanchez",
    src: "/music/until-i-found-you.mp3",
  },
];

const formatTime = (time) => {
  if (!Number.isFinite(time)) return "0:00";
  return `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(
    2,
    "0",
  )}`;
};

export default function WeddingMusicPlayer() {
  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const shouldPlayRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const current = songs[index];

  const play = async () => {
    shouldPlayRef.current = true;
    try {
      await audioRef.current?.play();
    } catch {
      setPlaying(false);
    }
  };

  const pause = () => {
    shouldPlayRef.current = false;
    audioRef.current?.pause();
  };

  const next = () => {
    shouldPlayRef.current = true;
    setIndex((prev) => {
      if (shuffle && songs.length > 1) {
        const offset = 1 + Math.floor(Math.random() * (songs.length - 1));
        return (prev + offset) % songs.length;
      }
      return (prev + 1) % songs.length;
    });
  };

  const previous = () => {
    shouldPlayRef.current = true;
    if (audioRef.current?.currentTime > 3) {
      audioRef.current.currentTime = 0;
    } else {
      setIndex((prev) => (prev - 1 + songs.length) % songs.length);
    }
  };

  const selectSong = (i) => {
    shouldPlayRef.current = true;
    if (i === index) {
      play();
    } else {
      setIndex(i);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    setTime(0);
    setDuration(0);

    if (shouldPlayRef.current) {
      audio.play().catch(() => setPlaying(false));
    }
  }, [index]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    const onOutside = (e) => {
      if (!containerRef.current?.contains(e.target)) {
        setIsOpen(false);
        setPlaylistOpen(false);
      }
    };

    document.addEventListener("pointerdown", onOutside);
    return () => document.removeEventListener("pointerdown", onOutside);
  }, []);

  const handleEnded = () => {
    if (repeat) {
      audioRef.current.currentTime = 0;
      play();
    } else {
      next();
    }
  };

  return (
    <div ref={containerRef} className="fixed bottom-8 left-6 z-50">
      <audio
        ref={audioRef}
        src={current.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={handleEnded}
      />

      <div className="relative flex h-20 items-center">
        {/* Expanding panel */}
        <div
          className={`
            absolute left-10 top-1/2
            -translate-y-1/2
            h-[76px]
            overflow-hidden rounded-full
            border border-[#C9924D]
            bg-gradient-to-r from-[#FFF8EB] to-[#F7E7D1]
            shadow-[0_8px_25px_rgba(120,75,30,0.2)]
            backdrop-blur-xl
            transition-[width,opacity] duration-500 ease-in-out
            ${
              isOpen
                ? "w-[min(760px,calc(100vw-100px))] opacity-100"
                : "w-0 border-transparent opacity-0 pointer-events-none"
            }
          `}
        >
          <div
            className="
              flex h-full min-w-[760px]
              items-center gap-4 pl-14 pr-5
              text-[#956323]
            "
          >
            {/* Song details */}
            <div className="w-56 shrink-0">
              <p className="truncate font-serif text-lg italic">
                {current.title}
              </p>
              <p className="truncate text-xs">{current.artist}</p>

              <div className="mt-1 flex items-center gap-2">
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  value={time}
                  onChange={(e) => {
                    audioRef.current.currentTime = Number(e.target.value);
                  }}
                  className="w-full accent-[#C9924D]"
                  aria-label="Song progress"
                />
                <span className="whitespace-nowrap text-[10px]">
                  {formatTime(time)}/{formatTime(duration)}
                </span>
              </div>
            </div>

            <div className="h-10 w-px bg-[#C9924D]/50" />

            {/* Controls */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={() => setShuffle(!shuffle)}
                aria-label="Shuffle"
                aria-pressed={shuffle}
                className={shuffle ? "text-[#C9924D]" : ""}
              >
                <MdShuffle size={20} />
              </button>

              <button onClick={previous} aria-label="Previous">
                <MdSkipPrevious size={25} />
              </button>

              <button
                onClick={playing ? pause : play}
                aria-label={playing ? "Pause" : "Play"}
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-full bg-gradient-to-b
                  from-[#DCA65D] to-[#A96D20]
                  text-white shadow-md
                  transition-transform hover:scale-105
                "
              >
                {playing ? <MdPause size={27} /> : <MdPlayArrow size={27} />}
              </button>

              <button onClick={next} aria-label="Next">
                <MdSkipNext size={25} />
              </button>

              <button
                onClick={() => setRepeat(!repeat)}
                aria-label="Repeat current song"
                aria-pressed={repeat}
                className={repeat ? "text-[#C9924D]" : ""}
              >
                <MdRepeat size={20} />
              </button>
            </div>

            <div className="h-10 w-px bg-[#C9924D]/50" />

            {/* Volume */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={() => setVolume(volume === 0 ? 0.65 : 0)}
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
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-16 accent-[#C9924D]"
                aria-label="Volume"
              />

              <span className="text-xs">{Math.round(volume * 100)}%</span>
            </div>

            {/* Playlist button */}
            <button
              onClick={() => setPlaylistOpen(!playlistOpen)}
              aria-label="Toggle playlist"
              aria-expanded={playlistOpen}
              className="shrink-0 rounded-xl border border-[#C9924D] p-2"
            >
              <MdQueueMusic size={23} />
            </button>
          </div>
        </div>

        {/* Main floral button */}
        <button
          onClick={() => {
            setIsOpen((prev) => !prev);
            setPlaylistOpen(false);
          }}
          aria-label={isOpen ? "Close music panel" : "Open music panel"}
          aria-expanded={isOpen}
          className="
            relative z-10 flex h-20 w-20
            items-center justify-center
            rounded-full border-2 border-[#C9924D]
            bg-gradient-to-br from-[#FFF8EB] to-[#EAC99A]
            text-[#956323]
            shadow-[0_5px_20px_rgba(120,75,30,0.25)]
            transition-transform duration-300
            hover:scale-105
          "
        >
          <MdMusicNote size={35} />
        </button>

        {/* Playlist dropdown */}
        {isOpen && playlistOpen && (
          <div
            className="
              absolute left-12 top-[90px] z-20
              w-[min(340px,calc(100vw-90px))]
              rounded-2xl border border-[#C9924D]
              bg-[#FFF8EB]/95 p-3
              shadow-xl backdrop-blur-xl
            "
          >
            <div className="mb-3 flex items-center gap-2 px-2 text-sm text-[#956323]">
              <MdQueueMusic size={20} />
              Playlist ({songs.length} Songs)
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
                    ${i === index ? "bg-[#EFD4AD]" : "hover:bg-[#F5E6D0]"}
                  `}
                >
                  <span className="text-[#B9823D]">
                    {i === index && playing ? "♫" : <MdPlayArrow size={20} />}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-sm text-[#80501F]">
                      {song.title}
                    </p>
                    <p className="truncate text-xs text-[#A47C50]">
                      {song.artist}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
