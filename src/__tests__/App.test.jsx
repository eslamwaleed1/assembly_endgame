import React from "react";
import App from "../App.jsx";
import { describe, it, expect, beforeEach } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event"
import wordLists from "../data/wordLists.js"
import { MemoryRouter } from "react-router-dom";

describe("App", () => {
    beforeEach(() => {
        render(<App />);
    });

    it("page loads successfully", () => {
        expect(screen.getByText("Assembly: Endgame")).toBeDefined();
        expect(screen.getAllByRole("button", { name: /^Guess/ })).toHaveLength(wordLists.length)
    });

    it("landing page navigates to game page", async () => {
        const user = userEvent.setup();
        const animalsButton = screen.getByRole("button", { name: "Guess Animals" });
        await user.click(animalsButton);
        expect(screen.getByText("Start Game")).toBeDefined();
    });
});
