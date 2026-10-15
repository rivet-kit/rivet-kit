import React from "react";
import {
  tokenToName,
  getRegisteredIcon,
  isSvgPath,
  getGlyph,
  type IconDefinition,
  type IconToken,
  type IconName,
} from "@rivet-kit/core";

export interface HfIconProps extends React.SVGProps<SVGSVGElement> {
  name?: IconName | string;
  token?: IconToken;
  path?: string;
  paths?: string[];
  viewBox?: string;
  size?: number | string;
  decorative?: boolean;
  ariaLabel?: string;
  className?: string;
  stroke?: string;
  strokeWidth?: number | string;
}

export const HfIcon: React.FC<HfIconProps> = ({
  name,
  token,
  path,
  paths,
  viewBox: customViewBox,
  size = 20,
  decorative = true,
  ariaLabel,
  className = "",
  stroke: propStroke,
  strokeWidth: propStrokeWidth,
  style,
  ...rest
}) => {
  const customDef: IconDefinition | undefined =
    typeof name === "string" ? getRegisteredIcon(name) : undefined;
  const isDirect = typeof name === "string" && isSvgPath(name);
  const resolvedName = name || (token ? tokenToName[token] : undefined);
  const glyph = !path && !paths && !isDirect && !customDef ? getGlyph(resolvedName) : undefined;

  const effectiveViewBox = customViewBox || customDef?.viewBox || glyph?.viewBox || "0 0 24 24";
  const pixelSize = typeof size === "number" ? `${size}px` : size;
  const ariaLabelValue = decorative ? undefined : ariaLabel || "icon";

  const renderContent = () => {
    if (path) {
      return <path d={path} fill="currentColor" />;
    }
    if (paths && paths.length > 0) {
      return (
        <g fill="currentColor">
          {paths.map((p, idx) => (
            <path key={idx} d={p} />
          ))}
        </g>
      );
    }
    if (isDirect && typeof name === "string") {
      return <path d={name} fill="currentColor" />;
    }
    if (customDef) {
      if (customDef.paths && customDef.paths.length > 0) {
        return (
          <g fill={customDef.fill || "currentColor"}>
            {customDef.paths.map((p, idx) => (
              <path key={idx} d={p} />
            ))}
          </g>
        );
      }
      return (
        <path
          d={customDef.path}
          fill={customDef.fill || "currentColor"}
          fillRule={customDef.fillRule}
        />
      );
    }
    if (glyph) {
      return (
        <g
          stroke={propStroke || glyph.stroke || "currentColor"}
          strokeWidth={propStrokeWidth ?? glyph.strokeWidth ?? 1.8}
          strokeLinecap={glyph.strokeLinecap}
          strokeLinejoin={glyph.strokeLinejoin}
          fill={glyph.fill || "none"}
        >
          {glyph.elements.map((el, idx) => {
            if (el.tag === "circle") {
              return <circle key={idx} {...el.attrs} />;
            }
            if (el.tag === "rect") {
              return <rect key={idx} {...el.attrs} />;
            }
            return <path key={idx} {...el.attrs} />;
          })}
        </g>
      );
    }
    return null;
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={effectiveViewBox}
      fill="none"
      width={pixelSize}
      height={pixelSize}
      aria-hidden={decorative ? true : undefined}
      aria-label={ariaLabelValue}
      role={decorative ? undefined : "img"}
      className={`hf-icon ${className}`.trim()}
      style={style}
      {...rest}
    >
      {renderContent()}
    </svg>
  );
};

export const RkIcon = HfIcon;
export default HfIcon;
