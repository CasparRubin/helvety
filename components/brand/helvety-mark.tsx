import type { SVGProps } from "react";

/**
 * Helvety square identifier (white tile, red "H" mark).
 */
export function HelvetyIdentifier(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      role="img"
      aria-label="Helvety"
      {...props}
    >
      <rect fill="#fff" width="500" height="500" />
      <path
        fill="#ff0000"
        d="m0,0v85.69h95.95v104.47h-40.11v114h40.11v110.14H0v85.69h500V0H0Zm307.62,414.31h-96.68v-125.49h-114.99v-84.96h114.99v-118.16h96.68v328.61Z"
      />
    </svg>
  );
}

/**
 * Helvety full wordmark logo (red tile with crisp white "HELVETY" lettering).
 * Original viewBox: 4000x1000
 */
export function HelvetyLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 4000 1000"
      role="img"
      aria-label="Helvety"
      {...props}
    >
      <rect fill="#fff" width="4000" height="1000" />
      <path
        fill="#ff0000"
        d="m0,0v1000h4000V0H0Zm634.65,762.89h-153.52V237.11h153.52v166.79h-61.87v183.1h61.87v175.89Zm338.67,0h-154.69v-200.78h-183.98v-135.94h183.98v-189.06h154.69v525.78Zm436.56-399.22h-219.14v73.44h193.75v121.88h-193.75v77.34h219.14v126.56h-372.66V237.11h372.66v126.56Zm401.02,399.22h-348.83V237.11h153.52v399.22h195.31v126.56Zm271.33,0h-182.03l-167.19-525.78h164.45l95.31,363.28,96.88-363.28h166.41l-173.83,525.78Zm550.23-399.22h-219.14v73.44h193.75v121.88h-193.75v77.34h219.14v126.56h-372.66V237.11h372.66v126.56Zm711.41,216.8v182.42h-158.59v-182.42l-133.44-260.65v43.85h-129.69v399.22h-153.52v-399.22h-130.47v-126.56h543.2l82.42,200,83.2-200h171.88l-175,343.36Z"
      />
    </svg>
  );
}

/**
 * Minimal GitHub mark icon (lucide-react v1 removed brand icons).
 */
export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
