import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { useDispatch } from "react-redux";
import History from "./screens/History";
import Library from './screens/Library';
import MangaCard from "./screens/MangaCard";
import NotFound from "./screens/NotFound";
import Reader from "./screens/Reader"
import SourceList from "./screens/SourceList";
import SourcePage from "./screens/SourcePage";
import { setSources } from "./store";
import './App.css'

function App() {
	const dispatch = useDispatch()

	useEffect(() => {
		fetch('/api/sources')
			.then(res => res.json().then((sources) => dispatch(setSources(sources))))
			.catch(console.error)
	}, [])

	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" index element={<Library />} />
				<Route path="/history" element={<History />} />
				<Route path="/sources" element={<SourceList />} />
				<Route path="/source/:sourceId" element={<SourcePage />} />
				<Route path="/manga/:mangaId" element={<MangaCard />} />
				<Route path="/reader/:chapterId" element={<Reader />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
		</BrowserRouter>
	)
}

export default App
