interface Props {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  siblings?: number
  className?: string
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblings = 1,
  className = "",
}: Props) {
  const range = (from: number, to: number, step: number = 1) => {
    let i = from
    const range: number[] = []
    while (i <= to) {
      range.push(i)
      i += step
    }
    return range
  }

  const fetchPageNumbers = () => {
    return range(1, totalPages)
  }

  const pageNumbers = fetchPageNumbers()

  if (totalPages <= 1) {
    return null
  }

  return (
    <nav
      className={`flex items-center justify-center gap-2 ${className}`}
      aria-label="Pagination"
    >
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Page précédente"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {pageNumbers.map((page) => {
        if (
          page === 1 ||
          page === totalPages ||
          (page >= currentPage - siblings && page <= currentPage + siblings)
        ) {
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`min-w-[40px] h-10 px-4 rounded-lg font-medium transition-colors ${
                page === currentPage
                  ? "bg-blue-600 text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </button>
          )
        } else if (
          page === currentPage - siblings - 1 ||
          page === currentPage + siblings + 1
        ) {
          return (
            <span
              key={page}
              className="px-2 text-gray-500"
              aria-hidden="true"
            >
              ...
            </span>
          )
        }
        return null
      })}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Page suivante"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </nav>
  )
}