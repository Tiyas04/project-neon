"use client";
import Image from "next/image";
import { useState } from "react";
import { menuDrop } from "@/public";
import TextHover from "./text-hover";
import { navItemss, socialItem } from "@/constants";

export default function Menu() {
	const [hidden, setHidden] = useState(true);

	return (
		<div
			style={{
				transform: hidden
					? "translate(-50%, calc(-100% + clamp(2.4rem, 4.7vw, 4.25rem)))"
					: "translate(-50%, clamp(-1.875rem, -2vw, -0.75rem))",
			}}
			className="fixed top-0 left-1/2 z-[110] transition-transform duration-500 ease-in-out">
			<div className="bg-[#b3eb16] p-[clamp(1rem,2.8vw,2.5rem)] w-[min(37.5vw,540px)] rounded-[clamp(1.25rem,3.5vw,3.125rem)] -mb-[clamp(2rem,6.7vw,6rem)] z-[999]">
				{navItemss.map((item) => (
					<div
						key={item.id}
						className="flex py-[clamp(0.25rem,0.55vw,0.5rem)] flex-col">
						<TextHover
							titile1={item.title}
							titile2={item.title}
							href={item.href}
							onNavigate={() => setHidden(true)}
						/>
						<span className="w-full border-b border-[#1c1c1c33]" />
					</div>
				))}
				<div className="w-full flex items-center justify-center py-[clamp(0.35rem,0.8vw,0.75rem)] gap-[clamp(0.25rem,0.55vw,0.5rem)]">
					{socialItem.map((item) => (
						<Image
							key={item.id}
							src={item.src}
							alt="menuDrop"
							width={30}
							height={30}
							className="w-[clamp(1rem,2.1vw,1.875rem)] h-auto cursor-pointer opacity-50 hover:opacity-100 transition-all duration-200 ease-linear hover:-translate-y-2 z-50"
						/>
					))}
				</div>
			</div>
			<div
				onClick={() => setHidden(!hidden)}
				className="relative cursor-pointer">
				<Image
					src={menuDrop}
					alt="menuDrop"
					width={180}
					height={180}
					className="w-full h-full object-cover"
				/>
				<div className="absolute left-1/2 bottom-[clamp(0.6rem,1.4vw,1.25rem)] -translate-x-1/2">
					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							setHidden(!hidden);
						}}
						className="cursor-pointer">
						<div
							className={`w-[clamp(1.1rem,1.95vw,1.75rem)] h-[2px] transition ease-in duration-150  bg-black/50 ${
								!hidden ? "rotate-45 mb-0  translate-y-[1px]" : "rotate-0 mb-1"
							} `}
						/>
						<div
							className={`w-[clamp(1.1rem,1.95vw,1.75rem)] h-[2px] transition ease-in duration-150 bg-black/50 ${
								!hidden ? "hidden mb-0" : "mb-1"
							} `}
						/>
						<div
							className={`w-[clamp(1.1rem,1.95vw,1.75rem)] h-[2px] transition ease-in duration-150 bg-black/50  ${
								!hidden ? "-rotate-45 mb-0" : "rotate-0"
							}`}
						/>
					</button>
				</div>
			</div>
		</div>
	);
}