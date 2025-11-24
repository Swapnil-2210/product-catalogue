export default function Pagination({ current, total, onPageChange }) {
  return (
    <div className="mt-4 flex justify-center items-center gap-5">
      <button
        className={`px-3 py-1 bg-green-400 rounded hover:bg-green-500 disabled:opacity-50`}
        disabled={current === 1}
        onClick={() => onPageChange(current - 1)}
      >
        Prev
      </button>

      <span className="font-semibold uppercase">
        Page {current} of {total}
      </span>

      <button
        className={`px-3 py-1 bg-green-400 rounded hover:bg-green-500 disabled:opacity-50`}
        disabled={current === total}
        onClick={() => onPageChange(current + 1)}
      >
        Next
      </button>
    </div>
  );
}
