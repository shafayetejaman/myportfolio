import {
    BootstrapIcon,
    DjangoIcon,
    ExpressIcon,
    LaravelIcon,
    MongooseIcon,
    NodeIcon,
    QtIcon,
    ReactIcon,
    TailwindIcon,
} from "../component/TechIcons.jsx"

export const orbit = {
    label: "Technology icons orbiting an AI brain: React, Node.js, Django, Laravel, Express, Qt, Mongoose, Bootstrap and Tailwind CSS.",
    rings: [
        {
            name: "inner",
            radius: 100,
            duration: 18,
            tilt: 72,
            yaw: -28,
            offset: 0,
            // Projection compensation for the scene's 1000px perspective, so
            // the tilted ellipse stays visually centred on the core.
            shiftX: -0.4,
            shiftY: -2.6,
            items: [
                { name: "React", Icon: ReactIcon },
                { name: "Node.js", Icon: NodeIcon },
                { name: "Django", Icon: DjangoIcon },
            ],
        },
        {
            name: "middle",
            radius: 150,
            duration: 28,
            tilt: 68,
            yaw: 58,
            offset: 40,
            shiftX: 1.5,
            shiftY: -4.2,
            items: [
                { name: "Laravel", Icon: LaravelIcon },
                { name: "Express", Icon: ExpressIcon },
                { name: "Qt", Icon: QtIcon },
            ],
        },
        {
            name: "outer",
            radius: 200,
            duration: 40,
            tilt: 22,
            yaw: -12,
            offset: 80,
            shiftX: -7,
            shiftY: -13.7,
            items: [
                { name: "Mongoose", Icon: MongooseIcon },
                { name: "Bootstrap", Icon: BootstrapIcon },
                { name: "Tailwind CSS", Icon: TailwindIcon },
            ],
        },
    ],
}
