import { useState } from "react"
import { NavLink } from "react-router"
import { Manga } from "../../types"
import LoadingIcon from "../LoadingIcon"
import "./MangaView.css"

interface Props {
    manga: Manga
}

const MangaView = (props: Props) => {
    const { manga } = props
    const [isLoading, setLoading] = useState<boolean>(true)

    return (
        <NavLink key={`manga-view-${manga.id}`} to={`/manga/${manga.id}`} className="manga-view-container">
            <div className="manga-view">
                <div style={{ display: "block", position: "relative" }}>
                    <img
                        className="thumbnail"
                        src={`/api/manga/${manga.id}/thumbnail`}
                        alt=""
                        onLoad={() => setLoading(false)}
                        onError={() => setLoading(false)}
                    />
                    {manga.library && <img style={{ position: "absolute", top: 5, left: 5 }} src="/assets/book.png" width={20} />}
                    <img style={{ position: "absolute", top: 5, right: 5 }} src={`/api/sources/${manga.source}/icon`} width={20} />
                    {isLoading ? <LoadingIcon style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} /> : null}
                </div>
                <p className="title">{manga.title}</p>
            </div>
        </NavLink>
    )
}

export default MangaView