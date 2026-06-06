import { useRef } from "react"
import { Manga } from "../../types"
import MangaView from "../MangaView"
import "./MangaList.css"

interface Props {
    mangas: Manga[]
    onEndReached?: () => void
}

const MangaList = (props: Props) => {
    const { mangas } = props
    const ref = useRef<HTMLDivElement>(null);

    return (
        <div
            ref={ref}
            className="manga-list"
            onScroll={() => {
                const container = ref.current;
                if (container) {
                    const { scrollTop, scrollHeight, clientHeight } = container;
                    if (scrollTop + clientHeight >= scrollHeight - 1) {
                        props.onEndReached?.()
                    }
                }
            }}
        >
            {mangas.map((manga, index) => <MangaView key={index} manga={manga} />)}
        </div>
    )
}

export default MangaList