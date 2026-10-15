import React from "react";

export interface TimelineEvent {
  status?: string;
  date?: string;
  icon?: string;
  color?: string;
  content?: React.ReactNode;
}

export interface TimelineProps {
  value?: TimelineEvent[];
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({ value = [], className = "" }) => {
  return (
    <div
      className={`rk-timeline p-timeline flex flex-col gap-6 relative pl-6 border-l-2 border-gray-200 dark:border-gray-800 ${className}`.trim()}
    >
      {value.map((item, index) => (
        <div key={index} className="relative">
          <span className="absolute -left-[31px] top-0 w-3 h-3 rounded-full bg-emerald-600 ring-4 ring-white dark:ring-gray-900" />
          {item.status && (
            <div className="font-bold text-sm text-gray-800 dark:text-gray-200">{item.status}</div>
          )}
          {item.date && <div className="text-xs text-gray-500 mb-1">{item.date}</div>}
          {item.content && (
            <div className="text-sm text-gray-600 dark:text-gray-400">{item.content}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Timeline;
