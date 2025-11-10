import { useEffect, useState } from 'react';

interface Snowflake {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  wind: number;
  opacity: number;
}

const Snowfall = () => {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    // Create snowflakes
    const numberOfSnowflakes = 50;
    const flakes: Snowflake[] = [];

    for (let i = 0; i < numberOfSnowflakes; i++) {
      flakes.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * -100,
        size: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 3 + 2,
        wind: Math.random() * 0.5 - 0.25,
        opacity: Math.random() * 0.6 + 0.4,
      });
    }

    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute animate-snowfall"
          style={{
            left: `${flake.x}%`,
            top: `${flake.y}%`,
            fontSize: `${flake.size}rem`,
            opacity: flake.opacity,
            animationDuration: `${flake.speed}s`,
            animationDelay: `${Math.random() * 5}s`,
            filter: 'drop-shadow(0 0 8px rgba(147, 197, 253, 0.6))',
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
};

export default Snowfall;
