import { useEffect, useState } from "react"
import MangaList from "../../components/MangaList"
import { Manga } from "../../types"

const Library = () => {
    const [mangas, setMangas] = useState<Manga[]>([])

    useEffect(() => {
        fetch("/api/library")
            .then((response) => response.json().then(setMangas))
            .catch(console.error)
    }, [])

    return (
        <MangaList mangas={mangas} />
    )
}


export default Library