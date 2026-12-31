
"use client";

import Button from "./button";
import Image from "next/image";
import { motion } from "framer-motion";
import { flowCurveTextCopy } from "@/public";
import { useAuth } from "./auth-provider";

export default function Footer() {
	const { openRegister } = useAuth();
	return (
		<div className="w-full bg-[#071A17] px-[clamp(0.85rem,2.8vw,2.5rem)] pt-[clamp(3.5rem,9vw,8rem)] overflow-hidden">
			<h1 className="text-[24vw] uppercase leading-none text-center tracking-[-5] font-humaneMedium text-white">
				join the movement
			</h1>
			<div className="relative w-full flex items-center justify-center mt-[clamp(0.5rem,2vw,1.5rem)]">
				<Image
					src={flowCurveTextCopy}
					alt=""
					width={1000}
					height={1000}
					className="w-[85%] md:w-[70%] h-auto object-cover"
				/>
				<button
					type="button"
					onClick={openRegister}
					aria-label="Register for NES 2027"
					className="absolute -bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:-bottom-[clamp(1rem,4vw,3.5rem)] md:right-[clamp(1rem,18vw,18rem)] z-20 pointer-events-auto cursor-pointer border-0 bg-transparent p-0 transition-transform hover:scale-105 active:scale-95">
					<div className="relative pointer-events-none">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src={"/circlerotation.svg"}
							alt="Rotating NES badge"
							width={1430}
							height={1100}
							loading="lazy"
							decoding="async"
							className="nes-spin-6s block h-auto w-[112px] md:w-[min(22vw,320px)]"
						/>
						<h1 className="pointer-events-none text-[21px] md:text-[min(3.8vw,55px)] absolute top-[47.5%] left-1/2 -translate-x-1/2 -translate-y-1/2 uppercase leading-tight font-humaneMedium text-black">
							Register
						</h1>
					</div>
				</button>
			</div>
			<div className="w-full flex items-center justify-center pt-[clamp(3.5rem,8vw,7rem)] pb-[clamp(3rem,6vw,5.5rem)]">
				<Button title="register now" className="px-6 py-2.5 text-sm md:text-base" onClick={openRegister} />
			</div>
		</div>
	);
}
	