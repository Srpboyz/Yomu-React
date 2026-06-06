import { useState } from "react"
import LoadingIcon from "../../components/LoadingIcon"

interface Props {
    url: string
}

const Image = ({ url }: Props) => {
    const [loaded, setLoaded] = useState(false);

    return (
        <div className={`reader-page-container${!loaded ? "-loading" : ""}`}>
            {!loaded && <LoadingIcon style={{ height: undefined, aspectRatio: 1 }} />}

            <img
                className="reader-page"
                style={{ display: !loaded ? "none" : undefined }}
                onLoad={() => setLoaded(true)}
                src={url}
            />
        </div>
    );
}

export default Image