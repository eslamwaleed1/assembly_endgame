import React from "react"
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Game from "./pages/Game";

export default function App() {
	const [lastGames, setLastGames] = useState([]);

	function updateLastGames(lastGame) {
		setLastGames((prevState) => {
			if (prevState.length === 5) {
				return prevState.map((prevGame, index) => {
					if (index === 0)
						return {
							word: lastGame.word,
							status: lastGame.status,
							time: lastGame.time,
							score: lastGame.score,
						};
					return { ...prevGame };
				});
			}
			return [
				...prevState,
				{
					word: lastGame.word,
					status: lastGame.status,
					time: lastGame.time,
					score: lastGame.score,
				},
			];
		});
	}

	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Landing lastGames={lastGames} />} />
				<Route
					path="/game"
					element={<Game updateLastGames={updateLastGames} />}
				/>
			</Routes>
		</BrowserRouter>
	);
}
