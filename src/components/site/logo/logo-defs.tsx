import { gradients, layers, LOGO_HEIGHT, LOGO_WIDTH, type LogoLayer } from "./paths";

const order = Object.keys(layers) as LogoLayer[];

/**
 * The logo's artwork, defined once per page. Every logo on the page (header,
 * footer, splash) is a small `<use href="#tgma-logo">`, so the path data is
 * sent only once and Client Components can show the logo without bundling it.
 */
export function LogoDefs() {
  return (
    <svg aria-hidden focusable="false" width="0" height="0" className="absolute size-0 overflow-hidden">
      <defs>
        {order.map((k) => {
          const { axis, stops } = gradients[k];
          return (
            <linearGradient
              key={k}
              id={`tgma-logo-${k}-fill`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2={axis === "x" ? LOGO_WIDTH : 0}
              y2={axis === "y" ? LOGO_HEIGHT : 0}
            >
              {stops.map(([offset, color]) => (
                <stop key={offset} offset={offset} stopColor={color} />
              ))}
            </linearGradient>
          );
        })}
        <symbol id="tgma-logo" viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}>
          {order.map((k) => (
            <path key={k} id={`tgma-logo-${k}`} d={layers[k]} fill={`url(#tgma-logo-${k}-fill)`} fillRule="evenodd" />
          ))}
        </symbol>
      </defs>
    </svg>
  );
}
