import { createContext, useCallback, useContext } from "react"

// Shared by PowerCable and the cards it connects. Cards ask whether they are
// unlocked (`ready`) and report when they have actually appeared (`onVisible`)
// so the cable can be drawn before the next card is allowed in.
export const PowerCableContext = createContext({
    enabled: false,
    drawnCount: 0,
    notifyShown: () => {},
})

export function usePowerCableCard(index) {
    const { enabled, drawnCount, notifyShown } = useContext(PowerCableContext)

    // The first card is always allowed in. Every later card waits until the
    // cable leading to it has finished drawing.
    const ready = !enabled || index === 0 || drawnCount >= index

    // Gated cards appear as soon as their cable finishes, even if they are
    // still below the fold. Scrolling shouldn't be required to trigger them.
    const revealOnReady = enabled && index > 0

    const onVisible = useCallback(() => {
        if (enabled) notifyShown(index)
    }, [enabled, index, notifyShown])

    return { ready, revealOnReady, onVisible }
}
