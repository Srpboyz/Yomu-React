import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { Chapter } from "../../types"
import NotFound from "../NotFound"
import "./Reader.css"

const Reader = () => {
    const { chapterId } = useParams()
    if (!parseInt(chapterId as string)) {
        return <NotFound />
    }


    const navigate = useNavigate();

    const [chapter, setChapter] = useState<Chapter | null | undefined>(undefined)
    const [pages, setPages] = useState<string[]>([])
    const [currentPage, setCurrentPage] = useState<number>(0)
    const [overlayHidden, setOverlayHidden] = useState<boolean>(false)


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
            .then(res => res.json().then(pages => {
                if (!cancelled) { setPages([...pages]) }
            }))
        setPages([])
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
        return <h2>Loading...</h2>
    }

    return (
        <div id="reader">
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
                <input type="range" value={currentPage} min={0} max={pages.length - 1} step={1} />
                <p>{currentPage + 1}/{pages.length}</p>
            </div>

            <div
                id="page-container"
                onClick={() => setOverlayHidden(hidden => !hidden)}
                onScroll={() => {
                    setOverlayHidden(true);
                    Array.from(document.getElementsByClassName("reader-page")).some((image, index) => {
                        const bounds = image.getBoundingClientRect()
                        if (bounds.bottom > 0) {
                            setCurrentPage(index)
                            return true
                        }
                        return false
                    })
                    console.log()
                }}
            >
                {pages.map((page) => (
                    <img
                        className="reader-page"
                        src={`/api/chapter/${chapter.id}/page?url=${page}`}
                    />
                ))}
            </div>
        </div>
    )
}

export default Reader