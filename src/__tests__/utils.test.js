import { describe, it, expect } from "vitest";
import { getRandomNumber, getTwoRandomNumbers, calculateScore } from "../utils/utils.js"

describe("getRandomNumber()", () => {
    it("returns a random number between 0 and a speified end", () => {
        expect(getRandomNumber(100)).toBeGreaterThanOrEqual(0)
        expect(getRandomNumber(100)).toBeLessThanOrEqual(100)
    })
})

describe("getTwoRandomNumbers()", () => {
    it("returns two different random numbers between 0 and a specified end", () => {
        const result = getTwoRandomNumbers(100)
        expect(result).toBeInstanceOf(Array)
        expect(result).toHaveLength(2)
        expect(result.every(n => n <= 100 && n >= 0)).toBe(true)
    })
})

describe("calculateScore()", () => {
    it("calculates the score of the game", () => {
        const result = calculateScore({
            minutes: 0,
            seconds: 45,
            isGameWon: true,
            wrongGuessCount: 4,
            countdownMilliSeconds: 45000
        })
        expect(result).toBeGreaterThan(0)
        expect(Number.isInteger(result)).toBe(true)
    })
    it("calculates the score of the game", () => {
        const result = calculateScore({
            minutes: 0,
            seconds: 45,
            isGameWon: false,
            wrongGuessCount: 8,
            countdownMilliSeconds: 45000
        })
        expect(result).toBeGreaterThan(0)
        expect(Number.isInteger(result)).toBe(true)
    })
})
