import Game from "./Game.jsx";
import { useNavigate } from "react-router-dom";
import { Fragment } from "react/jsx-runtime";
import React from "react"

export default function Landing({ lastGames }) {
	const themes = ["Animals", "Anime Characters", "Technical Terms"];
	const navigate = useNavigate();

	function handleClick(index) {
		navigate("/game", { state: { theme: index + 1 } });
	}

	return (
		<div className="game-page-container">
			<Header />
			<section
				aria-label="theme options for words"
				className="flex flex-col gap-2"
			>
				{themes.map((theme, index) => (
					<OptionButton
						theme={theme}
						handleClick={() => handleClick(index)}
						key={index}
					/>
				))}
			</section>
			<section aria-label="past games 5 games summary">
				<table className="min-w-full border border-gray-300 rounded-xl overflow-hidden bg-[#e4e4e4]">
					<thead className="bg-gray-100">
						<tr>
							<th className="last-games-table-head-cell">#</th>
							<th className="last-games-table-head-cell">Word</th>
							<th className="last-games-table-head-cell">Status</th>
							<th className="last-games-table-head-cell">Time Remaining</th>
							<th className="last-games-table-head-cell">Score</th>
						</tr>
					</thead>
					<tbody>
						{lastGames.map((game, index) => (
							<tr className="border-t hover:bg-gray-50" key={index}>
								<td className="last-games-table-body-cell">{index + 1}</td>
								<td className="last-games-table-body-cell">
									{game.word.toUpperCase()}
								</td>
								<td className="last-games-table-body-cell">
									{game.status.toUpperCase()}{" "}
								</td>
								<td className="last-games-table-body-cell">{`0${
									game.time.minutes
								}:${
									game.time.seconds > 9
										? game.time.seconds
										: `0${game.time.seconds}`
								}`}</td>
								<td className="last-games-table-body-cell">{game.score}</td>
							</tr>
						))}
						{lastGames.length === 0 ? (
							<>
								<tr className="border-t hover:bg-gray-50">
									<td className="last-games-table-body-cell">1</td>
									<td className="last-games-table-body-cell"></td>
									<td className="last-games-table-body-cell"></td>
									<td className="last-games-table-body-cell"></td>
									<td className="last-games-table-body-cell"></td>
								</tr>
								<tr className="border-t hover:bg-gray-50">
									<td className="last-games-table-body-cell">2</td>
									<td className="last-games-table-body-cell"></td>
									<td className="last-games-table-body-cell"></td>
									<td className="last-games-table-body-cell"></td>
									<td className="last-games-table-body-cell"></td>
								</tr>
							</>
						) : null}
					</tbody>
				</table>
			</section>
		</div>
	);
}

function Header() {
	return (
		<header className="flex flex-col justify-center items-center gap-3">
			<h1 className="text-[#F9F4DA] font-medium text-xl">Assembly: Endgame</h1>
			<p className="text-[#8E8E8E] max-w-[400px] text-center">
				Guess the word in under 9 attempts to keep the programming world safe
				from Assembly!
			</p>
		</header>
	);
}

function OptionButton({ theme, handleClick }) {
	return (
		<button
			className="text-black bg-[#a7a7a7] px-20 py-2 border-2 border-[#D7D7D7] rounded-sm cursor-pointer hover:opacity-85"
			onClick={handleClick}
		>
			Guess {theme}
		</button>
	);
}
