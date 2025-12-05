import React from "react"

export default function Header() {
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