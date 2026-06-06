import { CSSProperties } from "react"
import "./LoadingIcon.css"

interface Props {
    style?: CSSProperties
}

const LoadingIcon = ({ style }: Props) => {
    return (
        <div className="loading-icon-container" style={style}>
            <img src="/assets/loading.gif" alt="loading" />
        </div>
    )
}

export default LoadingIcon