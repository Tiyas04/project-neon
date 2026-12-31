
"use client";
import Image from "next/image";
import { useRef } from "react";
import { AnimatedText } from "@/components";
import { motion, useScroll, useTransform } from "framer-motion";
import { emoji1, emoji2, emoji3, flowCurveText, whoweareline } from "@/public";
import { useAuth } from "./auth-provider";

export default function WhoWeAre() {
	const { openRegister } = useAuth();
	const container1Ref = useRef(null);
	const container2Ref = useRef(null);

	const { scrollYProgress: scrollYProgress1 } = useScroll({
		target: container1Ref,
		offset: ["start end", "end start"],
	});

	const { scrollYProgress: scrollYProgress2 } = useScroll({
		target: container2Ref,
		offset: ["start end", "end start"],
	});
	const cq = useTransform(scrollYProgress1, [0, 1], [0, 90]);
	const crq = useTransform(scrollYProgress1, [0, 1], [0, 25]);
	const mq = useTransform(scrollYProgress2, [0, 1], [0, -90]);
	const mrq = useTransform(scrollYProgress2, [0, 1], [0, 25]);

	return (
		<>
			<div id="who-we-are" className="w-full min-h-fit md:h-[100svh] bg-greenColor pt-12 md:pt-[clamp(5rem,8vw,6.5rem)] pb-6 md:pb-[clamp(2.5rem,4vw,3.5rem)] overflow-hidden">
				<div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 md:gap-[clamp(1.5rem,2vw,2rem)] px-5 md:px-[clamp(1rem,2.8vw,2.5rem)] h-full">
					<div className="w-full md:w-1/2 flex flex-col justify-between gap-3 md:gap-[clamp(1.25rem,2vw,1.75rem)] relative md:h-full">
						<div className="flex flex-col">
							<AnimatedText
								text="What is the"
								className="text-[clamp(4rem,19vw,5.25rem)] md:text-[min(12.2vw,185px)] text-[#1c1c1c] overflow-hidden leading-[0.84]"
							/>
							<AnimatedText
								text="NES 2027"
								className="text-[clamp(4rem,19vw,5.25rem)] md:text-[min(12.2vw,185px)] text-[#1c1c1c] overflow-hidden leading-[0.84]"
							/>
						</div>
						<div className="hidden md:block absolute top-1/2 -left-1/4 -translate-y-1/2 overflow-hidden pointer-events-none">
							<Image
								src={whoweareline}
								alt="whoweareimg"
								width={300}
								height={300}
								className="w-[min(20.8vw,300px)] h-auto"
							/>
						</div>
						<div className="w-full flex justify-start md:justify-end items-end">
							<motion.p className="w-full md:w-[68%] lg:w-1/2 leading-snug text-[clamp(0.88rem,3.6vw,1.02rem)] md:text-[clamp(0.85rem,1.1vw,1.08rem)] uppercase font-helveticaNeue text-[#1c1c1c]">
								NES is NIT Rourkela&apos;s flagship entrepreneurship summit,
								bringing together startups, investors, and innovators.
								Since 2013, E-Cell NITR has been empowering young minds
								to turn bold ideas into reality.
							</motion.p>
						</div>
					</div>
					<div
						ref={container1Ref}
						className="w-full md:w-1/2 relative min-h-[250px] md:min-h-0 md:h-full flex justify-center md:justify-end items-center md:items-start">
						<Image
							src={flowCurveText}
							alt="flowCurveTextImg"
							width={750}
							height={750}
							className="w-[86%] max-w-[340px] md:max-w-[92%] md:w-auto md:max-h-[78svh] h-auto object-contain"
						/>
						<motion.div
							className="absolute top-0 right-2 md:right-[clamp(0.5rem,3.3vw,3rem)] pointer-events-none"
							style={{ y: cq, rotate: crq }}>
							<Image
								src={emoji1}
								alt="flowCurveTextImg"
								width={300}
								height={300}
								className="w-[120px] md:w-[min(17vw,250px)] h-auto"
							/>
						</motion.div>
						<button
							type="button"
							onClick={openRegister}
							aria-label="Register for NES 2027"
							className="absolute bottom-1 right-1 md:bottom-[clamp(0.25rem,1vw,0.75rem)] md:right-[clamp(0.25rem,1.5vw,1rem)] z-20 pointer-events-auto cursor-pointer border-0 bg-transparent p-0 transition-transform hover:scale-105 active:scale-95">
							<div className="relative pointer-events-none">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src="/circlerotation.svg"
									alt="Rotating green register badge"
									width={1430}
									height={1100}
									loading="lazy"
									decoding="async"
									className="nes-spin-6s block h-auto w-[112px] md:w-[min(19vw,280px)]"
								/>
								<span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[21px] md:text-[min(2.8vw,42px)] uppercase leading-tight font-humaneMedium text-black tracking-wide">
									Register
								</span>
							</div>
						</button>

							</div>
						</div>
					</div>

		
			<div className="w-full min-h-fit md:h-[100svh] bg-greenColor pt-10 pb-12 md:py-[clamp(4rem,8vw,6rem)] px-4 md:px-[clamp(1rem,2vw,1.5rem)] overflow-hidden relative flex items-center">
				<div className="w-full flex h-full relative items-center justify-center">
					<div
						ref={container2Ref}
						className="hidden md:flex w-1/5 flex-col justify-between gap-4 relative h-full">
						<motion.div
							className="flex flex-col pointer-events-none"
							style={{ y: mq, rotate: mrq }}>
							<Image
								src={emoji3}
								alt="emoji3img"
								width={300}
								height={300}
								className="w-[min(16vw,240px)] h-auto"
							/>
						</motion.div>
					</div>
					<div className="w-full md:w-3/5 h-full flex justify-center items-center relative z-10">
						<div className="flex flex-col gap-2.5 md:gap-[clamp(1.25rem,2.8vw,2.5rem)] items-center text-center">
							<motion.p className="text-center leading-tight tracking-widest text-sm md:text-[clamp(0.9rem,1.2vw,1.125rem)] uppercase font-medium font-bodoniseventytwo text-[#1c1c1c]">
								WHO WE ARE
							</motion.p>
							<div className="w-full flex flex-col items-center justify-center overflow-hidden">
								<AnimatedText
									className="text-[#1c1c1c] leading-[0.86] text-[clamp(3.2rem,14.8vw,4.7rem)] md:text-[min(10.5vw,155px)] overflow-hidden justify-center flex-wrap"
									text="A Visionary and"
								/>
								<AnimatedText
									className="text-[#1c1c1c] leading-[0.86] text-[clamp(3.2rem,14.8vw,4.7rem)] md:text-[min(10.5vw,155px)] overflow-hidden justify-center flex-wrap"
									text="Ambitious community"
								/>
								<AnimatedText
									className="text-[#1c1c1c] leading-[0.86] text-[clamp(3.2rem,14.8vw,4.7rem)] md:text-[min(10.5vw,155px)] overflow-hidden justify-center flex-wrap"
									text="for Founders and"
								/>
								<AnimatedText
									className="text-[#1c1c1c] leading-[0.86] text-[clamp(3.2rem,14.8vw,4.7rem)] md:text-[min(10.5vw,155px)] overflow-hidden justify-center flex-wrap"
									text="Innovators to connect"
								/>
							</div>
						</div>
						<motion.div
							className="hidden md:block absolute -bottom-12 -right-12 overflow-hidden pointer-events-none"
							style={{ y: mq, rotate: mrq }}>
							<Image
								src={emoji2}
								alt="emoji2img"
								width={300}
								height={300}
								className="w-[min(16vw,230px)] h-auto"
							/>
						</motion.div>
					</div>
					<div className="hidden md:block w-1/5 h-full overflow-hidden">
						<Image
							src={whoweareline}
							alt="whoweareimg"
							width={400}
							height={400}
							className="absolute top-1/2 -right-[min(4vw,3.5rem)] -translate-y-1/2 w-[min(22vw,320px)] h-auto pointer-events-none"
						/>
					</div>
				</div>
				{/* Clean corner mobile accent graphics */}
				<Image
					src={emoji3}
					alt=""
					aria-hidden="true"
					width={120}
					height={120}
					className="md:hidden pointer-events-none absolute top-3 left-3 w-[84px] h-auto opacity-95"
				/>
				<Image
					src={emoji2}
					alt=""
					aria-hidden="true"
					width={120}
					height={120}
					className="md:hidden pointer-events-none absolute bottom-2 right-3 w-[88px] h-auto opacity-95"
				/>
			</div>
		</>
	);
}
