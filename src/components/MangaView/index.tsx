import { NavLink } from "react-router"
import { Manga } from "../../types"
import "./MangaView.css"

interface Props {
    manga: Manga
}

const MangaView = (props: Props) => {
    const { manga } = props

    return (
        <NavLink key={`manga-view-${manga.id}`} to={`/manga/${manga.id}`} className="manga-view-container">
            <div className="manga-view">
                <img
                    className="thumbnail"
                    src={`/api/manga/${manga.id}/thumbnail`}
                />
                <p className="title">{manga.title}</p>
            </div>
        </NavLink>
    )
}

export default MangaView