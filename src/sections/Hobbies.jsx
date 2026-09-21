import { useEffect, useState } from "react";

function Hobbies() {
  const [rapidElo, setRapidElo] = useState(null);
  const [displayElo, setDisplayElo] = useState(0);

  // Replace with your exact Chess.com username
  const CHESS_USERNAME = "Muhammad_Haseeb_Khan";

  useEffect(() => {
    async function fetchChessData() {
      try {
        const response = await fetch(
          `https://api.chess.com/pub/player/${CHESS_USERNAME}/stats`
        );
        if (!response.ok) throw new Error("Failed to fetch");

        const data = await response.json();
        const rating = data.chess_rapid?.last?.rating ?? 1237;
        setRapidElo(rating);
      } catch (err) {
        setRapidElo(1237); // Fallback to 1237 on network error
      }
    }

    fetchChessData();
  }, [CHESS_USERNAME]);

  // Count-Up Animation
  useEffect(() => {
    if (rapidElo === null) return;

    const duration = 1200;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      const currentVal = Math.floor(progress * rapidElo);

      setDisplayElo(currentVal);

      if (frame >= totalFrames) {
        setDisplayElo(rapidElo);
        clearInterval(counter);
      }
    }, frameRate);

    return () => clearInterval(counter);
  }, [rapidElo]);

  return (
    <section id="hobbies" className="w-full border-t border-zinc-800/80">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-2xl font-light tracking-tight text-zinc-400 sm:text-4xl">
          <span>I am rated at</span>
          
          {/* Large Animated Counter */}
          <span className="font-display text-5xl font-semibold text-zinc-100 sm:text-7xl">
            {rapidElo === null ? "..." : displayElo}
          </span>
          
          <span className="text-sm font-normal uppercase tracking-widest text-zinc-500 sm:text-base">
            ELO on chess.com
          </span>
        </div>
      </div>
    </section>
  );
}

export default Hobbies;