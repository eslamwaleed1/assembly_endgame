export function getRandomNumber(maxNumber) {
	return Number.parseInt(Math.random() * maxNumber);
}

export function getTwoRandomNumbers(maxNumber) {
	let first = getRandomNumber(maxNumber);
	let second = getRandomNumber(maxNumber);

	if (first !== second) return [first, second];
	if (first === maxNumber) return [first, second - 1];
	if (first === 0) return [first, second + 1];
}

export function calculateScore({minutes, seconds, isGameWon, wrongGuessCount, countdownMilliSeconds}) {
    let wonLoseScore = isGameWon ? 100 : 0;
	let guessScore =
		wrongGuessCount === 0
			? 12
			: Number.parseInt(12 / wrongGuessCount);
	let timePenality = countdownMilliSeconds / 1000 - (minutes * 60 + seconds);
	let score = wonLoseScore + guessScore - timePenality;
	return score > 0 ? score : 1;
}

export function getFarewellText(language) {
	const options = [
		`Farewell, ${language}`,
		`Adios, ${language}`,
		`R.I.P., ${language}`,
		`We'll miss you, ${language}`,
		`Oh no, not ${language}!`,
		`${language} bites the dust`,
		`Gone but not forgotten, ${language}`,
		`The end of ${language} as we know it`,
		`Off into the sunset, ${language}`,
		`${language}, it's been real`,
		`${language}, your watch has ended`,
		`${language} has left the building`,
	];

	return options[language.length];
}
