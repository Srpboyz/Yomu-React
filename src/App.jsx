import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, Outlet, useLocation } from "react-router";
import { useDispatch } from "react-redux";
import History from "./screens/History";
import Library from './screens/Library';
import MangaCard from "./screens/MangaCard";
import NotFound from "./screens/NotFound";
import Reader from "./screens/Reader"
import SourceList from "./screens/SourceList";
import SourcePage from "./screens/SourcePage";
import { sse } from "./sse";
import { setSources } from "./store";
import './App.css'


const Layout = () => {
	const { pathname } = useLocation()
	const items = [
		{ to: "/", label: "Library", active: pathname === "/" },
		{ to: "/history", label: "History", active: pathname.startsWith("/history") },
		{ to: "/sources", label: "Sources", active: pathname.startsWith("/source") },
	]


	return (
		<div className="app">
			{
				items.some((tab) => tab.active)
					? <nav className="nav">
						<img src="/assets/previous.png" alt="Back" onClick={() => window.history.back()} />
						{items.map((item) => (
							<Link key={item.to} to={item.to} className={item.active ? "active" : ""} aria-current={item.active ? "page" : undefined}>
								{item.label}
							</Link>
						))}
					</nav>
					: null
			}
			<main className="main">
				<Outlet />
			</main>
		</div>
	)
}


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
				<Route element={<Layout />}>
					<Route path="/" index element={<Library />} />
					<Route path="/history" element={<History />} />
					<Route path="/sources" element={<SourceList />} />
					<Route path="/source/:sourceId" element={<SourcePage />} />
					<Route path="/manga/:mangaId" element={<MangaCard />} />
					<Route path="/reader/:chapterId" element={<Reader />} />
					<Route path="*" element={<NotFound />} />
				</Route>
			</Routes>
		</BrowserRouter>
	)
}

export default App
