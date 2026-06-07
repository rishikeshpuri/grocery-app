import { useMemo, useRef, useState, type UIEvent, type ReactNode } from "react";

type VirtualizedGridProps<T> = {
  items: T[][];
  rowHeight: number;
  containerHeight: number;
  overscan?: number;
  renderRow: (rowItems: T[], rowIndex: number) => ReactNode;
  className?: string;
};

export default function VirtualizedGrid<T>({
  items,
  rowHeight,
  containerHeight,
  overscan = 2,
  renderRow,
  className = "",
}: VirtualizedGridProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const startRow = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const endRow = Math.min(
    items.length - 1,
    Math.floor((scrollTop + containerHeight) / rowHeight) + overscan,
  );

  const visibleRows = useMemo(
    () => items.slice(startRow, endRow + 1),
    [items, startRow, endRow],
  );

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    setScrollTop(event.currentTarget.scrollTop);
  };

  return (
    <div
      onScroll={handleScroll}
      className={`overflow-y-auto ${className}`}
      style={{ height: containerHeight }}
    >
      <div style={{ height: items.length * rowHeight, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            top: startRow * rowHeight,
            left: 0,
            right: 0,
          }}
        >
          {visibleRows.map((rowItems, index) => (
            <div key={startRow + index} style={{ height: rowHeight }}>
              {renderRow(rowItems, startRow + index)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
