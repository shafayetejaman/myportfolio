import { orbit } from "../data/orbit"

export default function Orbit({ active = false }) {
    let itemIndex = 0

    return (
        <div
            role="img"
            aria-label={orbit.label}
            className={`orbit-scene relative mx-auto h-[340px] w-full max-w-[480px] sm:h-[430px] ${active ? "is-active" : ""}`}
        >
            <div
                aria-hidden="true"
                className="orbit-glow absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-hero-glow blur-2xl"
            />

            {orbit.rings.map((ring, ringIndex) => {
                const ringDelay = 900 + ringIndex * 520

                return (
                    <div
                        key={ring.name}
                        aria-hidden="true"
                        className="orbit-ring"
                        style={{
                            "--tilt": `${ring.tilt}deg`,
                            "--yaw": `${ring.yaw}deg`,
                        }}
                    >
                        <div
                            className="orbit-path"
                            style={{
                                "--radius": `${ring.radius}px`,
                                "--enter-delay": `${ringDelay}ms`,
                            }}
                        />

                        {ring.items.map((item, index) => {
                            const Icon = item.Icon
                            const start =
                                ring.offset + (360 / ring.items.length) * index
                            const delay = 1000 + itemIndex * 180
                            itemIndex += 1

                            return (
                                <div
                                    key={item.name}
                                    className="orbit-slot"
                                    style={{
                                        "--start": `${start}deg`,
                                        "--duration": `${ring.duration}s`,
                                    }}
                                >
                                    <div
                                        className="orbit-position"
                                        style={{
                                            "--radius": `calc(${ring.radius}px * var(--orbit-scale))`,
                                        }}
                                    >
                                        <div className="orbit-counter">
                                            <div className="orbit-billboard">
                                                <span
                                                    className="orbit-badge shadow-[0_0_18px_rgba(34,197,94,0.22)]"
                                                    style={{
                                                        "--enter-delay": `${delay}ms`,
                                                    }}
                                                >
                                                    <Icon className="h-6 w-6" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )
            })}

            <div aria-hidden="true" className="orbit-core shadow-sphere" />
        </div>
    )
}
