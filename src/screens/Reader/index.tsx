import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router"
import LoadingIcon from "../../components/LoadingIcon"
import { Chapter } from "../../types"
import NotFound from "../NotFound"
import Image from "./Image"
import "./Reader.css"

const Reader = () => {
    const { chapterId } = useParams()
    if (!parseInt(chapterId as string)) {
        return <NotFound />
    }

    const navigate = useNavigate();

    const [chapter, setChapter] = useState<Chapter | null | undefined>(undefined)
    const [pageCount, setPageCount] = useState<number>(0)
    const [currentPage, setCurrentPage] = useState<number>(0)
    const [overlayHidden, setOverlayHidden] = useState<boolean>(false)
    const pagesContainerRef = useRef<HTMLDivElement>(null);
    const isProgramticScroll = useRef<boolean>(false)

    useEffect(() => {
        fetch(`/api/chapter/${chapterId}`)
            .then((response) => response.json().then((chapter: Chapter) => {
                setChapter(chapter)
            }))
    }, [])

    useEffect(() => {
        if (chapter === null || chapter === undefined) return;
        navigate(`/reader/${chapter.id}`, { replace: true })

        let cancelled = false
        fetch(`/api/chapter/${chapter.id}/pages`)
            .then(res => res.json().then(data => {
                if (!cancelled) { setPageCount(data.pages) }
            }))
        setPageCount(0)
        setCurrentPage(0)

        return () => { cancelled = true }
    }, [chapter])

    const getPreviousChapter = (chapterId: number) => {
        fetch(`/api/manga/${chapter?.manga}/chapters`)
            .then((response) => response.json().then((chapters: Chapter[]) => {
                const index = chapters.findIndex(ch => ch.id === chapterId)
                if (index >= 1) {
                    setChapter(chapters[index - 1])
                };
            }))
    }

    const getNextChapter = (chapterId: number) => {
        fetch(`/api/manga/${chapter?.manga}/chapters`)
            .then((response) => response.json().then((chapters: Chapter[]) => {
                const index = chapters.findIndex(ch => ch.id === chapterId)
                if (index <= chapters.length - 2) {
                    setChapter(chapters[index + 1])
                };
            }))
    }

    if (chapter === null) {
        return <NotFound />
    }

    if (chapter === undefined) {
        return <LoadingIcon />
    }

    return (
        <div
            id="reader"
            ref={pagesContainerRef}
            onClick={() => setOverlayHidden(hidden => !hidden)}
            onScroll={() => {
                if (!isProgramticScroll.current) { setOverlayHidden(true) } else { isProgramticScroll.current = false }

                const container = pagesContainerRef.current;
                if (container) {
                    const { scrollTop, scrollHeight, clientHeight } = container;
                    if (scrollTop + clientHeight >= scrollHeight - 1) {
                        fetch(`/api/chapter/${chapterId}/read`, { method: "POST" })
                    }
                }

                Array.from(document.getElementsByClassName("reader-page")).some((image, index) => {
                    const bounds = image.getBoundingClientRect()
                    if (bounds.bottom <= 0) return false;
                    setPageCount(pageCount => { if (index === pageCount - 1) fetch(`/api/chapter/${chapterId}/read`, { method: "POST" }); return pageCount })
                    setCurrentPage(index)
                    return true
                })
            }}
        >
            <div className={`overlay overlay-top ${overlayHidden ? 'hidden' : ''}`}>
                <button onClick={() => getPreviousChapter(chapter.id)}>
                    <img src="/assets/previous.png" width={20} />
                </button>
                <h3>{chapter.title}</h3>
                <button onClick={() => getNextChapter(chapter.id)}>
                    <img src="/assets/next.png" width={20} />
                </button>
            </div>

            <div className={`overlay overlay-bottom ${overlayHidden ? 'hidden' : ''}`}>
                <input
                    type="range"
                    min={0}
                    max={pageCount - 1}
                    step={1}
                    value={currentPage}
                    onChange={(e) => {
                        const container = pagesContainerRef.current;
                        if (!container) return;

                        const pages = container.getElementsByClassName("reader-page");
                        const target = pages[Number(e.target.value)] as HTMLElement | undefined;
                        isProgramticScroll.current = true
                        target?.scrollIntoView({ block: "start" });
                    }}
                />
                <p>{currentPage + 1}/{pageCount}</p>
            </div>

            <div id="page-container">
                {Array.from({ length: pageCount }, (_, index) => index).map((page) => (
                    <Image key={page} url={`/api/chapter/${chapter.id}/page/${page}`} />
                ))}
            </div>
        </div>
    )
}

export default Reader