import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

export default function ProductList({ data }) {
  console.log(data);

  const parentRef = useRef(null);

  const rowVirtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 84,
    overscan: 5,
  });

  return (
    <div className=" border rounded bg-white">
      <h2 className="text-lg font-bold mb-1 p-2">Frequent Items</h2>

      <div ref={parentRef} className="lg:h-[60vh] h-[50vh] overflow-auto">
        <div
          style={{
            height: rowVirtualizer.getTotalSize(),
            width: "100%",
            position: "relative",
          }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const item = data[virtualRow.index];
            if (!item) return null;

            return (
              <div
                key={virtualRow.key}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(${virtualRow.start}px)`,
                }}
                className="p-3 bg-white "
              >
                <div className="flex items-center justify-between  px-3 py-1 border-2 border-gray-300">
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.id}</p>
                    <p className="text-xs text-gray-500">
                      {item.freq ? `Freq: ${item.freq}` : ""}
                    </p>
                  </div>

                  <div className="text-right text-sm text-gray-500">
                    <div>{item.src}</div>
                    <div className="mt-2 text-xs">{item.unit}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
