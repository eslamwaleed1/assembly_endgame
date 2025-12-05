import { describe, it, expect } from "vitest"
import {render, screen } from "@testing-library/react"
import Header from "../components/Header.jsx"
import React from "react"

describe("Header", () => {
    it("renders with correct text", () => {
        render(<Header />)
        expect(screen.getByText("Assembly: Endgame")).toBeDefined()
    })
})
