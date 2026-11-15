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
    <div className={`hf-timeline rk-timeline ${className}`.trim()}>
      {value.map((item, index) => (
        <div key={index} className="hf-timeline__event">
          <div className="hf-timeline__marker">
            <span className="hf-timeline__marker-dot" />
            {index < value.length - 1 && <span className="hf-timeline__connector" />}
          </div>
          <div className="hf-timeline__content">
            {item.status && <p className="hf-timeline__status">{item.status}</p>}
            {item.date && <p className="hf-timeline__date">{item.date}</p>}
            {item.content && <p className="hf-timeline__desc">{item.content}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
