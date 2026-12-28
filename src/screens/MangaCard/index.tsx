import { useEffect, useState } from "react"
import { NavLink, useParams } from "react-router"
import { useSelector } from "react-redux"
import { sse, EventType } from "../../sse"
import { Chapter, Manga, ReduxState } from "../../types"
import LoadingIcon from "../../components/LoadingIcon"
import NotFound from "../NotFound"
import "./MangaCard.css"

const MangaCard = () => {
    const mangaId = parseInt(useParams().mangaId as string)
    if (!mangaId) return <NotFound />

    const [manga, setManga] = useState<Manga | undefined | null>(undefined)
    const [chapters, setChapters] = useState<Chapter[]>([])
    const [flipped, setFlipped] = useState<boolean>(false)
    const source = useSelector((state: ReduxState) => state.sources.find((source) => source.id === manga?.source))

    useEffect(() => {
        fetch(`/api/manga/${mangaId}`)
            .then((response) => response.json().then((manga: Manga) => {
                if (!manga.initialized) updateManga(manga.id);
                setManga(manga)
            }))
            .catch(() => setManga(null))

        fetch(`/api/manga/${mangaId}/chapters`)
            .then((response) => response.json().then(setChapters))


        const events = [
            EventType.LIBRARY_ADD,
            EventType.LIBRARY_REMOVE,
            EventType.MANGA_DETAILS_UPDATE,
            EventType.CHAPTER_LIST_UPDATE,
        ]
        // @ts-ignore
        events.forEach((eventType) => sse.addEventListener(eventType, messageReceived))
        return () => {
            // @ts-ignore
            events.forEach((eventType) => sse.removeEventListener(eventType, messageReceived))
        }
    }, [])

    const messageReceived = ({ type: eventType, detail: data }: CustomEvent<Manga>) => {
        if (eventType === EventType.CHAPTER_LIST_UPDATE) return fetchChapters();
        if (eventType === EventType.CHAPTER_READ_STATUS_CHANGED) {
            return setChapters((chapters) =>
                chapters.map(chapter => {
                    if (chapter.id !== data.id) return chapter;
                    return { ...chapter, read: !chapter.read }
                })
            );
        }

        if (data.id !== mangaId) return;
        if (eventType === EventType.LIBRARY_ADD) {
            // @ts-ignore
            return setManga(manga => { return { ...manga, library: true } });
        }
        if (eventType === EventType.LIBRARY_REMOVE) {
            // @ts-ignore
            return setManga(manga => { return { ...manga, library: false } })
        }
        if (eventType === EventType.MANGA_DETAILS_UPDATE) {
            return setManga(manga => { return { ...manga, ...data } })
        }

    }

    const updateManga = (mangaId: number) => {
        fetch(`/api/manga/${mangaId}/update`, { method: "POST" })
    }

    const fetchChapters = () => {
        fetch(`/api/manga/${mangaId}/chapters`)
            .then((response) => response.json().then(setChapters))
    }

    const markMangaLibraryStatus = (mangaId: number, library: boolean) => {
        fetch(`/api/library/${mangaId}`, { method: library ? "POST" : "DELETE" })
    }

    if (manga === null) {
        return <NotFound />
    }

    if (manga === undefined) {
        return <LoadingIcon />
    }

    return (
        <div id="manga-card">
            <div id="titlebar">
                <h2>{manga.title}</h2>
                <div id="titlebar-buttons">
                    <button onClick={() => updateManga(manga.id)}>
                        <img src="/assets/refresh.png" />
                    </button>
                    <button onClick={() => markMangaLibraryStatus(manga.id, !manga.library)}>
                        <img src={manga.library ? "/assets/minus.png" : "/assets/plus.png"} />
                    </button>
                </div>
            </div>
            <div id="manga-container">
                <div id="manga-details-container">
                    <img src={`/api/manga/${mangaId}/thumbnail`} />
                    <div id="manga-details">
                        <p><strong>Description</strong>: {manga.description || "None"}</p>
                        <p><strong>Author</strong>: {manga.author || "None"}</p>
                        <p><strong>Artist</strong>: {manga.artist || "None"}</p>
                        <p><strong>Source</strong>: {source?.name}</p>
                    </div>
                </div>
                <div id="chapter-list-container">
                    <div id="chapter-header">
                        <h2>Chapter List</h2>
                        <button onClick={() => setFlipped(flipped => !flipped)}>
                            <img src="/assets/flip.png" width={32} height={32} />
                        </button>
                    </div>
                    <div id="chapter-list">
                        {(flipped ? chapters : chapters.toReversed()).map((chapter) => {
                            return (
                                <div key={`chapter-item-${chapter.id}`} className={`chapter-item ${chapter.read ? 'read' : ''}`}>
                                    <NavLink to={`/reader/${chapter.id}`}>
                                        <h4>{chapter.title}</h4>
                                        <p>{new Date(chapter.uploaded * 1000).toLocaleDateString()}</p>
                                    </NavLink>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MangaCard