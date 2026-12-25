import { useEffect, useState } from "react"
import { MangaHistory } from "../../types"
import { NavLink } from "react-router"
import "./History.css"

const History = () => {
    const [history, setHistory] = useState<MangaHistory[]>([])

    useEffect(() => {
        fetch("/api/history")
            .then((response) => response.json().then(setHistory))
            .catch(console.error)
    }, [])


    return (
        <div id="history-list">
            {history.map((h) => {
                return (
                    <NavLink key={h.manga.id} to={`/manga/${h.manga.id}`}>
                        <div className="history-item">
                            <img src={`/api/manga/${h.manga.id}/thumbnail`} alt="" loading="lazy" />
                            <div>
                                <h2>{h.manga.title}</h2>
                                <p>Last Opened {new Date(h.opened * 1000).toLocaleString()}</p>
                            </div>
                        </div>
                    </NavLink>
                )
            })}
        </div>
    )
}

export default History