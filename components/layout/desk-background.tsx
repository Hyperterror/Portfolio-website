"use client";

export function DeskBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full bg-desk overflow-hidden">
      {/* Wood grain texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 40px,
            rgba(80, 60, 40, 0.08) 40px,
            rgba(80, 60, 40, 0.08) 41px
          ), repeating-linear-gradient(
            0deg,
            transparent,
            transparent 120px,
            rgba(60, 45, 30, 0.04) 120px,
            rgba(60, 45, 30, 0.04) 121px
          )`,
        }}
      />

      {/* Desk items - pencils, markers etc (only visible on larger screens) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {/* Pencil top-left */}
        <div
          className="absolute top-[8%] left-[4%] h-3 w-40 rounded-full opacity-40"
          style={{
            background:
              "linear-gradient(90deg, #d4a04a 0%, #e8c36a 70%, #2a2a2a 85%, #f0d68a 90%)",
            transform: "rotate(-15deg)",
          }}
        />
        {/* Marker */}
        <div
          className="absolute top-[12%] left-[6%] h-4 w-32 rounded-full opacity-35"
          style={{
            background:
              "linear-gradient(90deg, #3b82f6 0%, #3b82f6 60%, #1e40af 70%, #1e40af 100%)",
            transform: "rotate(-25deg)",
          }}
        />
        {/* Eraser bottom-right */}
        <div
          className="absolute right-[5%] bottom-[10%] h-8 w-14 rounded-sm opacity-30"
          style={{
            background: "#e8a0b0",
            transform: "rotate(8deg)",
          }}
        />
        {/* USB drive */}
        <div
          className="absolute top-[15%] right-[6%] h-6 w-16 rounded-sm opacity-25"
          style={{
            background:
              "linear-gradient(90deg, #555 0%, #888 50%, #444 100%)",
            transform: "rotate(12deg)",
          }}
        />
        {/* Headphones */}
        <svg
          className="absolute bottom-[15%] left-[5%] opacity-20"
          width="80"
          height="60"
          viewBox="0 0 80 60"
          fill="none"
          style={{ transform: "rotate(-10deg)" }}
        >
          <path
            d="M15 50 C15 25 25 10 40 10 C55 10 65 25 65 50"
            stroke="#666"
            strokeWidth="4"
            fill="none"
          />
          <rect x="8" y="42" width="14" height="18" rx="4" fill="#555" />
          <rect x="58" y="42" width="14" height="18" rx="4" fill="#555" />
        </svg>
        {/* Game controller */}
        <svg
          className="absolute right-[8%] bottom-[25%] opacity-20"
          width="70"
          height="45"
          viewBox="0 0 70 45"
          fill="none"
          style={{ transform: "rotate(5deg)" }}
        >
          <path
            d="M10 20 C10 8 20 5 35 5 C50 5 60 8 60 20 C60 35 50 42 42 42 L38 32 L32 32 L28 42 C20 42 10 35 10 20Z"
            fill="#444"
            stroke="#555"
            strokeWidth="1.5"
          />
          <circle cx="22" cy="20" r="3" fill="#666" />
          <circle cx="48" cy="16" r="2" fill="#e74c3c" />
          <circle cx="52" cy="20" r="2" fill="#3498db" />
          <circle cx="48" cy="24" r="2" fill="#2ecc71" />
          <circle cx="44" cy="20" r="2" fill="#f1c40f" />
        </svg>
        {/* RGB keyboard glow */}
        <div
          className="absolute top-[20%] right-[15%] h-16 w-36 rounded-md opacity-10"
          style={{
            background:
              "linear-gradient(135deg, #ff006680, #3b82f680, #22c55e80, #eab30880)",
            filter: "blur(20px)",
          }}
        />
        {/* Post-it with network diagram */}
        <div
          className="absolute top-[6%] right-[20%] flex h-20 w-20 items-center justify-center opacity-30"
          style={{
            background: "#fde68a",
            transform: "rotate(3deg)",
            boxShadow: "2px 2px 5px rgba(0,0,0,0.2)",
          }}
        >
          <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
            <circle cx="25" cy="10" r="4" fill="#666" />
            <circle cx="10" cy="35" r="4" fill="#666" />
            <circle cx="40" cy="35" r="4" fill="#666" />
            <line
              x1="25"
              y1="14"
              x2="10"
              y2="31"
              stroke="#666"
              strokeWidth="1"
            />
            <line
              x1="25"
              y1="14"
              x2="40"
              y2="31"
              stroke="#666"
              strokeWidth="1"
            />
            <line
              x1="14"
              y1="35"
              x2="36"
              y2="35"
              stroke="#666"
              strokeWidth="1"
            />
          </svg>
        </div>
        {/* Washi tape piece */}
        <div
          className="absolute top-[45%] left-[3%] h-5 w-24 rounded-sm opacity-25"
          style={{
            background:
              "repeating-linear-gradient(45deg, #f0abab, #f0abab 4px, #f8c8c8 4px, #f8c8c8 8px)",
            transform: "rotate(-3deg)",
          }}
        />
        {/* Pixel art sticker */}
        <div
          className="absolute bottom-[30%] left-[8%] opacity-25"
          style={{ transform: "rotate(5deg)" }}
        >
          <svg width="30" height="30" viewBox="0 0 8 8">
            <rect x="3" y="0" width="2" height="1" fill="#22c55e" />
            <rect x="2" y="1" width="4" height="1" fill="#22c55e" />
            <rect x="2" y="2" width="4" height="1" fill="#22c55e" />
            <rect x="1" y="3" width="6" height="1" fill="#22c55e" />
            <rect x="3" y="4" width="2" height="1" fill="#22c55e" />
            <rect x="2" y="5" width="1" height="2" fill="#22c55e" />
            <rect x="5" y="5" width="1" height="2" fill="#22c55e" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
