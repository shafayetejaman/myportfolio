import Home from "./pages/Home.jsx"
import useScrollSpeed from "./utils/useScrollSpeed.js"

export default function App() {
    useScrollSpeed()
    return <Home />
}
