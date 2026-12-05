import { useId } from "react"

/*
 * Solid AI brain mark: a filled brain silhouette with carved folds and
 * circuit nodes. The cut-ins are a mask, so the disc behind shows through
 * instead of being painted over. Decorative (aria-hidden); colour comes
 * from currentColor.
 */
export default function AiBrainIcon({ className = "" }) {
    const maskId = `ai-brain-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`

    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
            <defs>
                <mask
                    id={maskId}
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width="24"
                    height="24"
                >
                    <path
                        fill="#fff"
                        d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"
                    />
                    <path
                        fill="#fff"
                        d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"
                    />
                    <g
                        fill="none"
                        stroke="#000"
                        strokeWidth="1.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M9 13a4.5 4.5 0 0 0 3-4" />
                        <path d="M15 13a4.5 4.5 0 0 1-3-4" />
                        <path d="M12 13h3" />
                        <path d="M12 8h4" />
                    </g>
                    <g fill="#000">
                        <circle cx="15" cy="13" r="0.85" />
                        <circle cx="16" cy="8" r="0.85" />
                    </g>
                </mask>
            </defs>
            <rect
                width="24"
                height="24"
                fill="currentColor"
                mask={`url(#${maskId})`}
            />
        </svg>
    )
}
