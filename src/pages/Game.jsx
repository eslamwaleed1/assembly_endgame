import CountDown from "react-countdown";
import Confettie from "react-confetti";
import clsx from "clsx";
import LanguagesData from "../data/languagesData.js";
import Header from "../components/Header.jsx";
import WordLists from "../data/wordLists.js";
import React from "react"
import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
	getRandomNumber,
	getTwoRandomNumbers,
	calculateScore,
	getFarewellText,
} from "../utils/utils.js";

export default function Game({ updateLastGames }) {
	const location = useLocation();
	const { theme } = location.state;

	const [currentWord, setCurrentWord] = useState(getNewWord());
	const [hasGameStarted, setHasGameStarted] = useState(false);
	const [guessedLetters, setGuessedLetters] = useState("");
	const [isGameOver, setIsGameOver] = useState(false);

	let time = useRef(Date.now());
	let countdownRef = useRef(null);

	let wrongGuessCount = useRef(0);
	const isGameWon = checkIfGameWon();
	const alphabet = Array.from("abcdefghijklmnopqrstuvwxyz");
	const countdownMilliSeconds = 45000;

	let currentGame = {
		word: currentWord,
		status: isGameWon === true ? "Won" : "Lost",
		time: { minutes: 0, seconds: 0 },
		score: 0,
	};

	function getNewWord() {
		const list = WordLists[theme - 1];
		return list[getRandomNumber(list.length)];
	}

	function addLetter(char) {
		if (!isGameOver) {
			setGuessedLetters((prevLetters) =>
				prevLetters.includes(char) ? prevLetters : [...prevLetters, char]
			);
			if (!currentWord.includes(char)) wrongGuessCount.current++;
		}
		setIsGameOver(wrongGuessCount.current === 8);
	}

	useEffect(() => {
		if (isGameWon || isGameOver) {
			countdownRef.current.pause();
			if (currentGame !== undefined) {
				currentGame.score = calculateScore({
					minutes: currentGame.time.minutes,
					seconds: currentGame.time.seconds,
					wrongGuessCount: wrongGuessCount.current,
					isGameWon: isGameWon,
					countdownMilliSeconds: countdownMilliSeconds,
				});
			}
			updateLastGames(currentGame);
		}
	}, [isGameOver, isGameWon]);

	function checkIfGameWon() {
		let isGameWon = true;
		Array.from(currentWord).forEach((letter) => {
			isGameWon = isGameWon && guessedLetters.includes(letter);
		});
		return isGameWon;
	}

	function getTwoRandomCurrentLetters() {
		const indices = getTwoRandomNumbers(currentWord.length);
		return [currentWord[indices[0]], currentWord[indices[1]]];
	}

	return (
		<div className="game-page-container">
			<Header />
			<main className="flex flex-col items-center justify-around min-h-[85%]">
				{isGameWon && <Confettie />}
				<section
					aria-live="polit"
					role="status"
					className={clsx(
						"text-white flex flex-col justify-center items-center py-2 w-[350px] my-10 rounded-sm",
						isGameWon
							? "bg-[#10A95B]"
							: isGameOver
							? "bg-[#BA2A2A]"
							: wrongGuessCount.current > 0
							? "bg-[#7A5EA7]"
							: ""
					)}
				>
					{(isGameWon || isGameOver || wrongGuessCount.current > 0) && (
						<>
							<h2
								className={clsx(
									isGameOver || isGameWon ? "text-xl" : "text-md"
								)}
							>
								{isGameWon
									? "You win!"
									: isGameOver
									? "Game over!"
									: `${getFarewellText(
											LanguagesData[wrongGuessCount.current - 1].name
									  )} 🫡 `}
							</h2>
							{(isGameWon || isGameOver) && (
								<p>
									{isGameWon
										? "Will done! 🎉"
										: "You lose! Better start learning Assembly 😭"}
								</p>
							)}
						</>
					)}
				</section>

				<LanguageChips wrongGuessCount={wrongGuessCount.current} />

				<section className="flex gap-1">
					{currentWord.length > 0
						? Array.from(currentWord).map((char, index) =>
								guessedLetters.includes(char) ? (
									<div className="character-tile text-white" key={index}>
										{char.toLocaleUpperCase()}
									</div>
								) : (
									<div
										className={clsx({
											"character-tile": true,
											"text-[#BA2A2A]": isGameOver,
										})}
										key={index}
									>
										{isGameOver ? char.toLocaleUpperCase() : ""}
									</div>
								)
						  )
						: Array.from(WordLists[0][0]).map((char, index) => (
								<div className="character-tile text-white" key={index}></div>
						  ))}
				</section>

				{/*For assistive tech only.*/}
				<section className="sr-only" aria-live="polite" role="status">
					<p>
						Current word:{" "}
						{currentWord
							.split("")
							.map((letter) =>
								guessedLetters.includes(letter) ? letter + "." : "blank."
							)
							.join(" ")}
					</p>
				</section>

				<section className="flex flex-wrap gap-2 justify-center max-w-[500px]">
					{alphabet.map((char) => (
						<button
							key={char}
							className={clsx(
								"keyboard-key",
								guessedLetters.includes(char)
									? currentWord.includes(char)
										? "bg-[#10A95B] cursor-not-allowed"
										: "bg-[#EC5D49] cursor-not-allowed"
									: isGameOver || isGameWon || !hasGameStarted
									? "bg-[#FCBA29] opacity-50 cursor-not-allowed"
									: "bg-[#FCBA29] hover:opacity-80 cursor-pointer"
							)}
							onClick={() => {
								addLetter(char);
							}}
							disabled={guessedLetters.includes(char)}
							aria-disabled={guessedLetters.includes(char)}
							aria-label={`${char} key`}
						>
							{char.toUpperCase()}
						</button>
					))}
				</section>
				<section aria-label="Remaining guesses">
					<div
						className={clsx(
							"text-2xl",
							isGameWon
								? "text-[#10A95B]"
								: isGameOver || 8 - wrongGuessCount.current < 3
								? "text-[#EC5D49]"
								: "text-white"
						)}
					>
						Remaining guesses: {8 - wrongGuessCount.current}
					</div>
				</section>

				<section aria-label="timer">
					<CountDown
						date={time.current + countdownMilliSeconds}
						autoStart={false}
						onComplete={() => {
							currentGame.time = "00:00";
							setIsGameOver(true);
						}}
						ref={countdownRef}
						renderer={({ minutes, seconds }) => {
							currentGame.time = { minutes: minutes, seconds: seconds };
							return (
								<span
									className={clsx({
										"text-[#EC5D49]":
											(minutes === 0 && seconds === 0 && hasGameStarted) ||
											(hasGameStarted && isGameOver),
										"text-[#10A95B]": isGameWon,
										"text-white":
											!hasGameStarted || (!isGameOver && !isGameWon),
									})}
								>
									{minutes.toString().padStart(2, "0")}:
									{seconds.toString().padStart(2, "0")}
								</span>
							);
						}}
					/>
				</section>
				{(isGameOver || isGameWon) && (
					<button
						onClick={() => {
							setCurrentWord(getNewWord());
							setGuessedLetters([]);
							setHasGameStarted(false);
							setIsGameOver(false);
							time.current = Date.now();
							wrongGuessCount.current = 0;
							currentGame.status = isGameWon ? "Won" : "Lost";
						}}
						className="game-button"
						aria-live="polite"
						aria-label="Start a new game"
					>
						New Game
					</button>
				)}
				{!hasGameStarted && (
					<button
						onClick={() => {
							setHasGameStarted(true);
							setGuessedLetters(getTwoRandomCurrentLetters());
							countdownRef.current.start();
							wrongGuessCount.current = 0;
						}}
						className="game-button"
						aria-live="polite"
						aria-label="Press start to start timer"
					>
						Start Game
					</button>
				)}
			</main>
		</div>
	);
}

function LanguageChips({ wrongGuessCount }) {
	let localWrongGuessCount = wrongGuessCount;

	return (
		<section className="max-w-[380px] flex flex-wrap gap-1 justify-center">
			{LanguagesData.map((language, index) => (
				<div
					className={clsx(
						"py-1 px-2 rounded-sm",
						localWrongGuessCount > 0 && "opacity-10"
					)}
					style={{
						backgroundColor: language.backgroundColor,
						color: language.color,
					}}
					key={index}
				>
					{localWrongGuessCount-- > 0 ? "💀" : language.name}
				</div>
			))}
		</section>
	);
}
