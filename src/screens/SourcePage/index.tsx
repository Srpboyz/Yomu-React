import { useEffect, useState, memo } from "react";
import { useParams } from "react-router"
import { useSelector } from "react-redux"
import MangaList from "../../components/MangaList";
import { Manga, ReduxState } from "../../types";
import NotFound from "../NotFound"


const SourcePage = () => {
    const sourceId = parseInt(useParams().sourceId as string)
    if (!sourceId) {
        return <NotFound />
    }

    const source = useSelector((state: ReduxState) => state.sources.find((source) => source.id === sourceId))
    if (!source) {
        return <NotFound />
    }

    const [mangas, setMangas] = useState<Manga[]>([])
    const [page, setPage] = useState<number>(1)
    const [canLoadMore, setCanLoadMore] = useState<boolean>(true)
    const [isLoading, setLoading] = useState<boolean>(false)


    useEffect(() => fetchLatest(), [page])

    const fetchLatest = () => {
        if (!canLoadMore || isLoading) return;
        fetch(`/api/sources/${sourceId}/latest/${page}`)
            .then(res => res.json().then(mangaList => {
                setMangas(currentMangas => currentMangas.concat(mangaList.mangas));
                setCanLoadMore(mangaList.has_next_page);

            }))
            .catch((_e) => {
                setMangas(currentMangas => {
                    if (currentMangas.length === 0) {
                        return [];
                    }

                    return currentMangas;
                });
                setCanLoadMore(false);
            })
            .finally(() => {
                setLoading(false)
            })
        setLoading(true)
    }

    return (
        <MangaList mangas={mangas} onEndReached={() => { if (mangas.length !== 0) setPage(page + 1) }} />
    )
}

export default memo(SourcePage)