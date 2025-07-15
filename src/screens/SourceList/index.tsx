import { useEffect, useState } from "react"
import "./SourceList.css"
import { Source } from "../../types"
import { NavLink } from "react-router"

const SourceList = () => {
    const [sources, setSources] = useState<Source[]>([])

    useEffect(() => {
        fetch("/api/sources")
            .then((response) => response.json().then(setSources))
            .catch(console.log)
    }, [])


    return (
        <div id="source-list">
            {sources.map((source) => {
                return (
                    <NavLink to={`/source/${source.id}`}>
                        <div className="source">
                            <img src={`/api/sources/${source.id}/icon`} width={32} height={32} />
                            <h2 className="source-name">{source.name}</h2>
                        </div>
                    </NavLink>
                )
            })}
        </div>
    )
}

export default SourceList