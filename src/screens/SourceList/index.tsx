import { useSelector } from "react-redux";
import { NavLink } from "react-router"
import { ReduxState } from "../../types"
import "./SourceList.css"

const SourceList = () => {
    const sources = useSelector((state: ReduxState) => state.sources)

    return (
        <div id="source-list">
            {sources.map((source) => {
                return (
                    <NavLink key={source.id} to={`/source/${source.id}`}>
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