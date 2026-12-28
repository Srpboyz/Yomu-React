import { useEffect, useState } from "react"
import * as Tabs from "@radix-ui/react-tabs"
import MangaList from "../../components/MangaList"
import { sse, EventType } from "../../sse"
import { Category, Manga } from "../../types"
import "./Library.css"

const Library = () => {
    const [mangas, setMangas] = useState<Manga[]>([])
    const [categories, setCategories] = useState<Category[]>([{ id: -1, name: "All", mangas: [] }])
    const [tab, setTab] = useState<string>("-1");

    useEffect(() => {
        fetch("/api/library")
            .then((response) => response.json().then((mangas) => {
                setMangas(mangas);
                setCategories((categories) => categories.map(c => c.id === -1 ? { ...c, mangas: mangas } : c))
            }))
            .catch(console.error)


        fetch("/api/category").then(res => res.json().then((categories: Category[]) =>
            setCategories(ctgs => [...ctgs, ...categories.map(category => {
                fetch(`/api/category/${category.id}/mangas`).then(res => res.json().then((mangas: Manga[]) =>
                    setCategories(currentCategories => currentCategories.map((c =>
                        c.id === category.id ? { ...c, mangas: mangas } : c
                    )))
                ))
                return { ...category, mangas: [] }
            })])
        ))


        const events = [
            EventType.LIBRARY_ADD,
            EventType.LIBRARY_REMOVE,
            EventType.CATEGORY_CREATED,
            EventType.CATEGORY_DELETED,
            EventType.CATEGORY_MANGA_ADDED,
            EventType.CATEGORY_MANGA_REMOVED,
        ]
        // @ts-ignore
        events.forEach((eventType) => sse.addEventListener(eventType, messageReceived))
        return () => {
            // @ts-ignore
            events.forEach((eventType) => sse.removeEventListener(eventType, messageReceived))
        }
    }, [])


    const messageReceived = ({ type: eventType, detail: data }: CustomEvent<any>) => {
        if (eventType === EventType.LIBRARY_ADD) {
            return setMangas((mangas) => [...mangas, data].sort((a, b) => a.id - b.id));
        }

        if (eventType === EventType.LIBRARY_REMOVE) {
            return setMangas((mangas) => mangas.filter((manga) => manga.id !== data.id));
        }

        if (eventType === EventType.CATEGORY_CREATED) {
            return setCategories((categories) => [...categories, { ...data, mangas: [] }])
        }

        if (eventType === EventType.CATEGORY_DELETED) {
            return setCategories((categories) => categories.filter((category) => category.id !== data.id))
        }

        if (eventType === EventType.CATEGORY_MANGA_ADDED) {
            return setCategories((categories) => categories.map((category) => {
                if (category.id !== data.category_id) return category
                return {
                    ...category,
                    mangas: [...category.mangas, data.manga].sort((a, b) => a.id - b.id)
                }
            }))
        }

        if (eventType === EventType.CATEGORY_MANGA_REMOVED) {
            return setCategories((categories) => categories.map((category) => {
                if (category.id !== data.category_id) return category
                return { ...category, mangas: category.mangas.filter(manga => manga.id != data.manga_id) }
            }))
        }
    }

    return (
        <Tabs.Root value={tab} onValueChange={setTab} >
            <Tabs.List className="tabs">
                {categories.map((c) => <Tabs.Trigger value={c.id.toString()}>{c.name}</Tabs.Trigger>)}
            </Tabs.List>
            <MangaList mangas={tab == "all" ? mangas : categories.find((c) => c.id === parseInt(tab))?.mangas ?? []} />
        </Tabs.Root>
    )
}


export default Library