import React from "react";

export interface MenuItem {
  label?: string;
  icon?: string;
  command?: () => void;
  url?: string;
  separator?: boolean;
}

export interface MenuProps {
  model?: MenuItem[];
  className?: string;
}

export const Menu: React.FC<MenuProps> = ({ model = [], className = "" }) => {
  return (
    <div
      className={`hf-menu border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-xl p-1.5 shadow-md min-w-[180px] ${className}`.trim()}
    >
      {model.map((item, idx) => {
        if (item.separator) {
          return <hr key={idx} className="my-1 border-t border-gray-100 dark:border-gray-800" />;
        }

        const content = (
          <div
            className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors"
            onClick={item.command}
          >
            {item.icon && <i className={item.icon} />}
            <span>{item.label}</span>
          </div>
        );

        return item.url ? (
          <a key={idx} href={item.url} className="no-underline block">
            {content}
          </a>
        ) : (
          <div key={idx}>{content}</div>
        );
      })}
    </div>
  );
};

export interface PaginatorProps {
  first?: number;
  rows?: number;
  totalRecords?: number;
  onPageChange?: (event: { first: number; rows: number; page: number }) => void;
  className?: string;
}

export const Paginator: React.FC<PaginatorProps> = ({
  first = 0,
  rows = 10,
  totalRecords = 0,
  onPageChange,
  className = "",
}) => {
  const pageCount = Math.ceil(totalRecords / (rows || 1)) || 1;
  const currentPage = Math.floor(first / (rows || 1));

  const changePage = (p: number) => {
    if (p < 0 || p >= pageCount) return;
    onPageChange?.({ first: p * rows, rows, page: p });
  };

  return (
    <div className={`hf-paginator flex items-center justify-center gap-1 my-3 ${className}`.trim()}>
      <button
        type="button"
        disabled={currentPage === 0}
        onClick={() => changePage(currentPage - 1)}
        className="hf-paginator__step px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs disabled:opacity-40 cursor-pointer"
      >
        ‹ Prev
      </button>
      <span className="text-xs text-gray-500 px-3">
        Page {currentPage + 1} of {pageCount}
      </span>
      <button
        type="button"
        disabled={currentPage >= pageCount - 1}
        onClick={() => changePage(currentPage + 1)}
        className="hf-paginator__step px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs disabled:opacity-40 cursor-pointer"
      >
        Next ›
      </button>
    </div>
  );
};

export default Menu;
