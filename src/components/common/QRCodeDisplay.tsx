import React from 'react';

interface QRCodeDisplayProps {
  code: string;
  eventTitle: string;
}

// Simple SVG-based QR code placeholder that looks like a real QR code
function QRPattern({ size = 160 }: { size?: number }) {
  // Generate deterministic-looking QR pattern
  const cells = 21;
  const cellSize = size / cells;

  // Finder pattern positions (top-left, top-right, bottom-left)
  const finderPositions = [
    { x: 0, y: 0 },
    { x: cells - 7, y: 0 },
    { x: 0, y: cells - 7 },
  ];

  const isFinderCell = (row: number, col: number) => {
    for (const fp of finderPositions) {
      if (
        col >= fp.x && col < fp.x + 7 &&
        row >= fp.y && row < fp.y + 7
      ) {
        const innerCol = col - fp.x;
        const innerRow = row - fp.y;
        // Outer border
        if (innerCol === 0 || innerCol === 6 || innerRow === 0 || innerRow === 6) return true;
        // Inner square
        if (innerCol >= 2 && innerCol <= 4 && innerRow >= 2 && innerRow <= 4) return true;
        return false;
      }
    }
    return false;
  };

  // Simple pseudo-random for data modules
  const isData = (row: number, col: number, seed: number) => {
    return ((row * 31 + col * 17 + seed * 7) % 3) !== 0;
  };

  const seed = 42;
  const quiet = 1;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      {Array.from({ length: cells }).map((_, row) =>
        Array.from({ length: cells }).map((_, col) => {
          let filled = false;
          if (isFinderCell(row, col)) {
            filled = true;
          } else if (
            // Skip quiet zone around finders
            !((col <= 7 && row <= 7) || (col >= cells - 8 && row <= 7) || (col <= 7 && row >= cells - 8))
          ) {
            filled = isData(row, col, seed);
          }
          return filled ? (
            <rect
              key={`${row}-${col}`}
              x={col * cellSize}
              y={row * cellSize}
              width={cellSize}
              height={cellSize}
              fill="#242321"
            />
          ) : null;
        })
      )}
    </svg>
  );
}

export function QRCodeDisplay({ code, eventTitle }: QRCodeDisplayProps) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white border-2 border-[#E8E3DA] rounded-2xl p-6 inline-flex flex-col items-center gap-4 shadow-sm">
        {/* QR Code */}
        <div className="p-2 bg-white rounded-lg">
          <QRPattern size={160} />
        </div>

        {/* Code */}
        <div className="text-center">
          <p className="text-[10px] font-semibold text-[#879B7A] uppercase tracking-widest mb-1">
            Access Code
          </p>
          <p className="font-sans font-bold text-2xl text-[#242321] tracking-[0.15em]">{code}</p>
        </div>

        {/* Event name */}
        <div className="border-t border-[#EFE9DE] pt-3 w-full text-center">
          <p className="text-xs text-[#55514A] font-sans">{eventTitle}</p>
          <p className="text-[10px] text-[#879B7A] mt-0.5">Scan to join this event on Reconnect</p>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-[#879B7A] text-center max-w-[200px]">
        Print this and place it at the entrance
      </p>
    </div>
  );
}
