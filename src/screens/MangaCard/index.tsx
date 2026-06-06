import { useEffect, useState } from "react"
import { NavLink, useParams } from "react-router"
import { useSelector } from "react-redux"
import { Chapter, Manga, ReduxState } from "../../types"
import LoadingIcon from "../../components/LoadingIcon"
import NotFound from "../NotFound"
import "./MangaCard.css"

const MangaCard = () => {
    const { mangaId } = useParams()
    if (!parseInt(mangaId as string)) {
        return <NotFound />
    }

    const [manga, setManga] = useState<Manga | null | undefined>(undefined)
    const [chapters, setChapters] = useState<Chapter[]>([])
    const [flipped, setFlipped] = useState<boolean>(false)
    const source = useSelector((state: ReduxState) => state.sources.find((source) => source.id === manga?.source))

    useEffect(() => {
        fetch(`/api/manga/${mangaId}`)
            .then((response) => response.json().then(setManga))
            .catch(() => setManga(null))

        fetch(`/api/manga/${mangaId}/chapters`)
            .then((response) => response.json().then(setChapters))
    }, [])

    const updateManga = (mangaId: number) => {
        fetch(`/api/manga/${mangaId}/update`)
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
                    <button onClick={() => markMangaLibraryStatus(manga.id, false)}>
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