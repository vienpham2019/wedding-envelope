import { useEffect, useRef } from "react";

const frequencyBands = [
  [60, 150],
  [150, 300],
  [300, 600],
  [600, 1000],
  [1000, 2000],
  [2000, 4000],
];

const heightFactors = [0.72, 0.92, 1, 0.85, 0.95, 0.68];

export default function MusicVisualizer({ analyser, isPlaying, barCount = 6 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const frequencyData = analyser
      ? new Float32Array(analyser.frequencyBinCount)
      : null;

    const slotWidth = width / barCount;
    const barWidth = slotWidth * 0.7;

    const minHeight = barWidth * 0.65;

    const smoothHeights = new Float32Array(barCount).fill(minHeight);
    const energies = new Float32Array(barCount);

    let animationId;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      energies.fill(0);

      if (analyser && frequencyData && isPlaying) {
        analyser.getFloatFrequencyData(frequencyData);

        const binHz = analyser.context.sampleRate / analyser.fftSize;

        for (let i = 0; i < barCount; i++) {
          const progress = i / Math.max(1, barCount - 1);

          // Separate frequency range for each bar
          const [minHz, maxHz] =
            barCount === 6
              ? frequencyBands[i]
              : [
                  60 * Math.pow(4000 / 60, i / barCount),
                  60 * Math.pow(4000 / 60, (i + 1) / barCount),
                ];

          const startBin = Math.min(
            frequencyData.length - 1,
            Math.ceil(minHz / binHz),
          );

          const endBin = Math.min(
            frequencyData.length,
            Math.max(startBin + 1, Math.ceil(maxHz / binHz)),
          );

          let sum = 0;
          let count = 0;

          for (let j = startBin; j < endBin; j++) {
            const db = frequencyData[j];

            if (Number.isFinite(db)) {
              sum += Math.pow(10, db / 10);
            }

            count++;
          }

          // Average frequency-band power
          const power = sum / Math.max(1, count);

          const averageDb = 10 * Math.log10(Math.max(power, 1e-12));

          // Slightly boost higher frequencies
          const boostedDb = averageDb + progress * 6;

          // Soft compression without hard clipping
          energies[i] = 1 - Math.exp(-Math.max(0, boostedDb + 85) / 35);
        }
      }

      const overallEnergy = Math.max(...energies, 0);

      for (let i = 0; i < barCount; i++) {
        let targetHeight = minHeight;

        if (isPlaying && analyser && frequencyData) {
          // Keep weaker bars moving slightly with the music
          const energy = energies[i] * 0.85 + overallEnergy * 0.15;

          const factor = heightFactors[i % heightFactors.length];

          const maxHeight = height * 0.95 * factor;

          targetHeight =
            minHeight + energy * Math.max(0, maxHeight - minHeight);
        }

        // Fast rise, gentle fall
        const smoothing = targetHeight > smoothHeights[i] ? 0.28 : 0.15;

        smoothHeights[i] += (targetHeight - smoothHeights[i]) * smoothing;

        const barHeight = Math.max(minHeight, smoothHeights[i]);

        const x = i * slotWidth + (slotWidth - barWidth) / 2;

        const y = (height - barHeight) / 2;

        const gradient = ctx.createLinearGradient(x, y, x + barWidth, y);

        gradient.addColorStop(0, "#B9823D");
        gradient.addColorStop(0.45, "#FFE7B9");
        gradient.addColorStop(1, "#C9924D");

        ctx.save();

        ctx.fillStyle = gradient;
        ctx.shadowColor = "rgba(201, 146, 77, 0.35)";
        ctx.shadowBlur = 5;

        ctx.beginPath();
        ctx.roundRect(
          x,
          y,
          barWidth,
          barHeight,
          Math.min(barWidth / 2, barHeight / 2),
        );
        ctx.fill();

        // Thin golden border
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "rgba(201, 146, 77, 0.7)";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        ctx.restore();
      }

      if (isPlaying && analyser) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [analyser, isPlaying, barCount]);

  return (
    <canvas
      ref={canvasRef}
      width={120}
      height={100}
      className="block h-full w-full"
      role="img"
      aria-label="Live music visualizer"
    />
  );
}
