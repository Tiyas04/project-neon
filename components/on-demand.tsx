"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatedText } from "@/components";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";

export default function OnDemand({
	scrollYProgress,
}: {
	scrollYProgress: MotionValue<number>;
}) {
	const videoSectionRef = useRef<HTMLDivElement | null>(null);
	const videoRef = useRef<HTMLVideoElement | null>(null);
	const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const mq = window.matchMedia("(max-width: 767px)");
		const sync = () => setIsMobile(mq.matches);
		sync();
		mq.addEventListener("change", sync);
		return () => mq.removeEventListener("change", sync);
	}, []);

	// Desktop keeps original container scroll progress
	const desktopScale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);
	const desktopRotate = useTransform(scrollYProgress, [0, 0.3], [-5, 0]);

	// Mobile settles straight right as the video's bottom enters the bottom of the viewport
	const { scrollYProgress: mobileScrollProgress } = useScroll({
		target: videoSectionRef,
		offset: ["start end", "end end"],
	});
	const mobileScale = useTransform(mobileScrollProgress, [0, 1], [0.8, 1]);
	const mobileRotate = useTransform(mobileScrollProgress, [0, 1], [-5, 0]);

	const scale = isMobile ? mobileScale : desktopScale;
	const rotate = isMobile ? mobileRotate : desktopRotate;

	// Lazy-load the 14 MB recap video only when approaching the viewport,
	// and pause it automatically when scrolled away to save CPU/GPU/bandwidth.
	useEffect(() => {
		const section = videoSectionRef.current;
		if (!section) return;

		const loadObserver = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setShouldLoadVideo(true);
					loadObserver.disconnect();
				}
			},
			{ rootMargin: "350px 0px" }
		);
		loadObserver.observe(section);

		const playObserver = new IntersectionObserver(
			([entry]) => {
				const video = videoRef.current;
				if (!video) return;
				if (entry.isIntersecting) {
					video.play().catch(() => {});
				} else {
					video.pause();
				}
			},
			{ threshold: 0.1 }
		);
		playObserver.observe(section);

		return () => {
			loadObserver.disconnect();
			playObserver.disconnect();
		};
	}, []);

	return (
		<>
			<div id="nes-2027" className="w-full min-h-fit md:min-h-[62.5vw] lg:h-[100svh] flex items-center justify-center px-4 md:px-[clamp(1rem,2.8vw,2.5rem)] pt-12 pb-6 md:py-[clamp(4rem,8vw,6rem)]">
				<div className="w-full flex flex-col items-center justify-center gap-3 md:gap-[clamp(1.25rem,2.8vw,2.5rem)] overflow-hidden">
					<AnimatedText
						className="leading-none text-white text-[clamp(3.6rem,16vw,4.8rem)] md:text-[min(13.9vw,190px)]"
						text="NES 2027"
					/>
					<div className="flex flex-col gap-1 md:gap-[clamp(0.2rem,0.55vw,0.5rem)] items-center justify-center overflow-hidden text-center">
						<AnimatedText
							className="text-white leading-[0.9] text-[clamp(1.8rem,8.4vw,2.6rem)] md:text-[min(7.8vw,112px)] justify-center flex-wrap"
							text="Enter a world where ambition meets"
						/>
						<AnimatedText
							className="text-white leading-[0.9] text-[clamp(1.8rem,8.4vw,2.6rem)] md:text-[min(7.8vw,112px)] justify-center flex-wrap"
							text="innovation, bringing together founders,"
						/>
						<AnimatedText
							className="text-white leading-[0.9] text-[clamp(1.8rem,8.4vw,2.6rem)] md:text-[min(7.8vw,112px)] justify-center flex-wrap"
							text="investors, and visionary minds to explore"
						/>
						<AnimatedText
							className="text-white leading-[0.9] text-[clamp(1.8rem,8.4vw,2.6rem)] md:text-[min(7.8vw,112px)] justify-center flex-wrap"
							text="opportunities and shape the future of business."
						/>
					</div>
				</div>
			</div>
			<motion.div
				ref={videoSectionRef}
				style={{ scale, rotate }}
				className="w-full aspect-video md:aspect-auto md:h-[100svh] sticky top-16 md:top-0 left-0 overflow-hidden bg-[#071A17] will-change-transform">
				<div className="w-full h-full relative">
					<video
						ref={videoRef}
						src={shouldLoadVideo ? "/TheFlowParty.mp4" : undefined}
						preload="none"
						playsInline
						loop
						autoPlay
						muted
						className="w-full h-full object-cover"
					/>
					<div className="pointer-events-none absolute inset-0 bg-black/40" />
				</div>
				<div className="pointer-events-none absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2">
					<h1 className="text-[36vw] md:text-[42vw] uppercase leading-tight whitespace-nowrap tracking-[-5] font-humaneMedium text-white drop-shadow-lg">
						RECAP
					</h1>
				</div>
				<div className="pointer-events-none absolute bottom-2 md:bottom-[clamp(1.25rem,3vw,2.25rem)] text-center left-1/2 -translate-x-1/2 w-full px-4">
					<h1 className="text-[clamp(0.6rem,2.6vw,0.85rem)] md:text-[clamp(0.95rem,1.5vw,1.375rem)] font-helveticaNeue leading-tight text-white uppercase drop-shadow-md">
						Think
						<span className="text-[clamp(0.85rem,3.6vw,1.15rem)] md:text-[clamp(1.3rem,2.36vw,2.125rem)] font-bodoniseventytwo leading-tight lowercase">
							{" "}
							big{" "}
						</span>
						build boldly and <br /> lead the future
					</h1>
				</div>
			</motion.div>
		</>
	);
}
