export default function Tag({ children }) {
    return (
        <li className="rounded-full border border-border/80 bg-surface/40 px-3 py-1 text-xs font-medium text-primary-alt">
            {children}
        </li>
    )
}
