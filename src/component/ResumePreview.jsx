import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
    Download,
    Loader2,
    Maximize2,
    Minus,
    Plus,
    X,
} from "lucide-react"
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist"
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url"
import qcmsWasmUrl from "pdfjs-dist/wasm/qcms_bg.wasm?url"
import openjpegWasmUrl from "pdfjs-dist/wasm/openjpeg.wasm?url"
import jbig2WasmUrl from "pdfjs-dist/wasm/jbig2.wasm?url"
import { profile } from "../data/profile"
import { classNameJoin } from "../utils"

GlobalWorkerOptions.workerSrc = workerSrc

// Emit the optional PDF.js WASM helpers and point PDF.js at their directory.
const PDF_WASM_FILES = [qcmsWasmUrl, openjpegWasmUrl, jbig2WasmUrl]
const PDF_WASM_URL = PDF_WASM_FILES[0].slice(
    0,
    PDF_WASM_FILES[0].lastIndexOf("/") + 1
)

const ZOOM_MIN = 0.5
const ZOOM_MAX = 3
const ZOOM_STEP = 0.25
const RENDER_DEBOUNCE_MS = 120
const MAX_RENDER_WIDTH = 2400

function clampZoom(value) {
    return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, value))
}

function ToolButton({ label, active = false, className = "", children, ...props }) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            className={classNameJoin(
                "inline-flex h-9 w-9 items-center justify-center rounded-full border text-sm transition duration-200 disabled:cursor-not-allowed disabled:opacity-35",
                active
                    ? "border-primary/70 bg-primary/15 text-primary-alt"
                    : "border-border/70 bg-background/40 text-subtitle hover:border-primary/60 hover:text-primary-alt",
                className
            )}
            {...props}
        >
            {children}
        </button>
    )
}

function ResumePage({ pdf, pageNumber, layoutScale, renderScale }) {
    const canvasRef = useRef(null)
    const pageRef = useRef(null)
    const [baseViewport, setBaseViewport] = useState(null)
    const [rendered, setRendered] = useState(false)

    useEffect(() => {
        let cancelled = false

        pdf.getPage(pageNumber)
            .then((page) => {
                if (cancelled) {
                    page.cleanup()
                    return
                }
                pageRef.current = page
                setBaseViewport(page.getViewport({ scale: 1 }))
            })
            .catch(() => {})

        return () => {
            cancelled = true
            pageRef.current = null
        }
    }, [pdf, pageNumber])

    useEffect(() => {
        const page = pageRef.current
        const canvas = canvasRef.current
        if (!page || !canvas || !renderScale || !baseViewport) return

        let cancelled = false
        let task = null

        const draw = async () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            let pixelScale = renderScale * dpr

            // Keep the bitmap size sane when the user zooms far in.
            if (baseViewport.width * pixelScale > MAX_RENDER_WIDTH) {
                pixelScale = MAX_RENDER_WIDTH / baseViewport.width
            }

            const viewport = page.getViewport({ scale: pixelScale })
            const offscreen = document.createElement("canvas")
            offscreen.width = Math.max(1, Math.floor(viewport.width))
            offscreen.height = Math.max(1, Math.floor(viewport.height))

            task = page.render({ canvas: offscreen, viewport })
            await task.promise
            if (cancelled) return

            canvas.width = offscreen.width
            canvas.height = offscreen.height
            canvas.getContext("2d").drawImage(offscreen, 0, 0)
            setRendered(true)
        }

        draw().catch((error) => {
            if (error?.name !== "RenderingCancelledException") {
                console.error("Failed to render resume page", error)
            }
        })

        return () => {
            cancelled = true
            task?.cancel()
        }
    }, [renderScale, baseViewport])

    return (
        <div
            className="relative overflow-hidden rounded-md bg-white shadow-[0_10px_40px_rgba(0,0,0,0.5)] ring-1 ring-black/10"
            style={{
                width: baseViewport
                    ? baseViewport.width * layoutScale
                    : undefined,
                height: baseViewport
                    ? baseViewport.height * layoutScale
                    : undefined,
            }}
        >
            <canvas
                ref={canvasRef}
                className={classNameJoin(
                    "block h-full w-full transition-opacity duration-200",
                    rendered ? "opacity-100" : "opacity-0"
                )}
                role="img"
                aria-label={`Resume page ${pageNumber}`}
            />
            {!rendered && (
                <div className="absolute inset-0 animate-pulse bg-neutral-200" />
            )}
        </div>
    )
}

export default function ResumePreview({ url, downloadName, onClose }) {
    const [pdf, setPdf] = useState(null)
    const [numPages, setNumPages] = useState(0)
    const [firstPageSize, setFirstPageSize] = useState(null)
    const [status, setStatus] = useState("loading")
    const [zoom, setZoom] = useState(1)
    const [containerWidth, setContainerWidth] = useState(0)
    const [renderScale, setRenderScale] = useState(0)
    const [dragging, setDragging] = useState(false)

    const dialogRef = useRef(null)
    const scrollRef = useRef(null)
    const closeButtonRef = useRef(null)
    const dragRef = useRef(null)

    useEffect(() => {
        let cancelled = false
        const loadingTask = getDocument({
            url,
            wasmUrl: PDF_WASM_URL,
            useWorkerFetch: true,
        })

        loadingTask.promise
            .then(async (document) => {
                const firstPage = await document.getPage(1)
                if (cancelled) return

                const viewport = firstPage.getViewport({ scale: 1 })
                firstPage.cleanup()

                setFirstPageSize({ width: viewport.width, height: viewport.height })
                setNumPages(document.numPages)
                setPdf(document)
                setStatus("ready")
            })
            .catch(() => {
                if (!cancelled) setStatus("error")
            })

        return () => {
            cancelled = true
            loadingTask.destroy()
        }
    }, [url])

    useEffect(() => {
        const element = scrollRef.current
        if (!element) return

        const measure = () => setContainerWidth(element.clientWidth)
        measure()

        const observer = new ResizeObserver(measure)
        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    const fitScale = useMemo(() => {
        if (!firstPageSize || !containerWidth) return 0
        const horizontalPadding = containerWidth < 640 ? 24 : 48
        return Math.max(
            0.15,
            (containerWidth - horizontalPadding) / firstPageSize.width
        )
    }, [firstPageSize, containerWidth])

    const layoutScale = fitScale * zoom

    useEffect(() => {
        if (!layoutScale) return
        const timer = setTimeout(
            () => setRenderScale(layoutScale),
            RENDER_DEBOUNCE_MS
        )
        return () => clearTimeout(timer)
    }, [layoutScale])

    const zoomIn = useCallback(
        () => setZoom((current) => clampZoom(current + ZOOM_STEP)),
        []
    )
    const zoomOut = useCallback(
        () => setZoom((current) => clampZoom(current - ZOOM_STEP)),
        []
    )
    const fitWidth = useCallback(() => setZoom(1), [])

    useEffect(() => {
        const element = scrollRef.current
        if (!element) return

        const handleWheel = (event) => {
            if (!event.ctrlKey && !event.metaKey) return
            event.preventDefault()
            setZoom((current) => clampZoom(current - event.deltaY * 0.002))
        }

        element.addEventListener("wheel", handleWheel, { passive: false })
        return () => element.removeEventListener("wheel", handleWheel)
    }, [])

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "+" || event.key === "=") {
                event.preventDefault()
                zoomIn()
            } else if (event.key === "-" || event.key === "_") {
                event.preventDefault()
                zoomOut()
            } else if (event.key === "0") {
                event.preventDefault()
                fitWidth()
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [zoomIn, zoomOut, fitWidth])

    useEffect(() => {
        closeButtonRef.current?.focus()
    }, [])

    const handleDialogKeyDown = (event) => {
        if (event.key !== "Tab") return

        const root = dialogRef.current
        if (!root) return

        const focusable = Array.from(
            root.querySelectorAll(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
        ).filter((element) => element.offsetParent !== null)

        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
        }
    }

    const handlePointerDown = (event) => {
        if (event.button !== 0 || zoom <= 1) return

        const element = scrollRef.current
        if (!element) return

        dragRef.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            left: element.scrollLeft,
            top: element.scrollTop,
        }
        setDragging(true)
        element.setPointerCapture?.(event.pointerId)
    }

    const handlePointerMove = (event) => {
        const drag = dragRef.current
        const element = scrollRef.current
        if (!drag || !element || drag.id !== event.pointerId) return

        element.scrollLeft = drag.left - (event.clientX - drag.x)
        element.scrollTop = drag.top - (event.clientY - drag.y)
        event.preventDefault()
    }

    const handlePointerUp = (event) => {
        const drag = dragRef.current
        if (!drag) return

        dragRef.current = null
        setDragging(false)
        scrollRef.current?.releasePointerCapture?.(event.pointerId)
    }

    const zoomLabel = `${Math.round(zoom * 100)}%`
    const isReady = status === "ready" && pdf && layoutScale > 0

    return createPortal(
        <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Resume preview"
            ref={dialogRef}
            onKeyDown={handleDialogKeyDown}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose()
                }
            }}
        >
            <div className="flex h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-primary/45 bg-background shadow-[0_0_0_1px_rgba(34,197,94,0.28),0_0_80px_rgba(34,197,94,0.42),0_0_160px_rgba(34,197,94,0.18)] sm:h-[88vh] sm:rounded-3xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-surface/30 px-4 py-3 sm:px-6">
                    <div>
                        <p className="font-display text-lg font-semibold text-natural">
                            Resume
                        </p>
                        <p className="text-sm text-subtitle">{profile.name}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <a
                            href={url}
                            download={downloadName}
                            onClick={onClose}
                            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/55 bg-primary-alt/[0.16] px-5 py-2.5 text-sm font-semibold text-primary-alt backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-primary/70 hover:bg-primary-alt/[0.24]"
                        >
                            <Download size={16} aria-hidden="true" />
                            Download
                        </a>
                        <button
                            type="button"
                            ref={closeButtonRef}
                            onClick={onClose}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/40 text-subtitle transition duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary-alt"
                            aria-label="Close resume preview"
                        >
                            <X size={18} aria-hidden="true" />
                        </button>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-surface/20 px-3 py-2 sm:px-4">
                    <div className="flex items-center gap-1.5">
                        <ToolButton
                            label="Zoom out"
                            onClick={zoomOut}
                            disabled={zoom <= ZOOM_MIN}
                        >
                            <Minus size={16} aria-hidden="true" />
                        </ToolButton>
                        <span className="w-12 text-center text-sm font-semibold tabular-nums text-natural">
                            {zoomLabel}
                        </span>
                        <ToolButton
                            label="Zoom in"
                            onClick={zoomIn}
                            disabled={zoom >= ZOOM_MAX}
                        >
                            <Plus size={16} aria-hidden="true" />
                        </ToolButton>
                        <span
                            aria-hidden="true"
                            className="mx-1 h-5 w-px bg-border/70"
                        />
                        <ToolButton
                            label="Fit to width"
                            onClick={fitWidth}
                            active={zoom === 1}
                            disabled={zoom === 1}
                        >
                            <Maximize2 size={16} aria-hidden="true" />
                        </ToolButton>
                    </div>
                    <p className="text-xs text-subtitle">
                        {numPages > 0
                            ? `${numPages} page${numPages > 1 ? "s" : ""} · `
                            : ""}
                        Ctrl + scroll or + / − to zoom
                    </p>
                </div>

                <div
                    ref={scrollRef}
                    className={classNameJoin(
                        "resume-scroll relative flex-1 overflow-auto bg-[#0a0f0c] px-3 py-5 sm:px-6",
                        zoom > 1
                            ? dragging
                                ? "cursor-grabbing"
                                : "cursor-grab"
                            : ""
                    )}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    onDoubleClick={() =>
                        setZoom((current) => (current > 1 ? 1 : 2))
                    }
                >
                    {(status === "loading" ||
                        (status === "ready" && !isReady)) && (
                        <div className="flex h-full flex-col items-center justify-center gap-3 text-subtitle">
                            <Loader2
                                size={28}
                                className="animate-spin text-primary"
                                aria-hidden="true"
                            />
                            <p className="text-sm">Loading resume…</p>
                        </div>
                    )}

                    {status === "error" && (
                        <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center text-subtitle">
                            <p>The resume preview could not be loaded.</p>
                            <a
                                href={url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-sm font-semibold text-primary-alt underline underline-offset-4"
                            >
                                Open it in a new tab
                            </a>
                        </div>
                    )}

                    {isReady && (
                        <div className="mx-auto flex w-max flex-col items-center gap-4">
                            {Array.from({ length: numPages }, (_, index) => (
                                <ResumePage
                                    key={index}
                                    pdf={pdf}
                                    pageNumber={index + 1}
                                    layoutScale={layoutScale}
                                    renderScale={renderScale}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>,
        document.body
    )
}
