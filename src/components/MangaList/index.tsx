import { Manga } from "../../types"
import MangaView from "../MangaView"
import "./MangaList.css"

interface Props {
    mangas: Manga[]
}

const MangaList = (props: Props) => {
    const { mangas } = props

    return (
        <div className="manga-list">
            {mangas.map((manga) => <MangaView manga={manga} />)}
        </div>
    )
}

export default MangaList