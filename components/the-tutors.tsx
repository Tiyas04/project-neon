"use client";
import Image from "next/image";
import { tutorsItems } from "@/constants";
import { AnimatedText, Button, Sticky } from "@/components";
import { motion, MotionValue, useTransform } from "framer-motion";
import { useAuth } from "./auth-provider";

const speakerLoopItems = [...tutorsItems, ...tutorsItems];

export default function TheTutors({
	scrollYProgress,
}: {
	scrollYProgress: MotionValue<number>;
}) {
	const { openRegister } = useAuth();
	const rotate = useTransform(scrollYProgress, [0, 0.8], [8, 0]);
	const scale = useTransform(scrollYProgress, [0, 0.8], [0.8, 1]);
	return (
		<motion.div
			id="guest-speakers"
			style={{ scale, rotate }}
			className="w-full min-h-fit bg-[#010101] sticky top-0 left-0 overflow-hidden will-change-transform">
			<div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-2 md:gap-[clamp(0.75rem,1.5vw,1rem)] pt-[clamp(5rem,9vw,8rem)] pb-[clamp(1rem,2.5vw,2.25rem)] px-[clamp(1rem,2.8vw,2.5rem)]">
				<AnimatedText
					text="Guest Speakers"
					className="text-[clamp(3.8rem,17vw,5rem)] md:text-[min(13.5vw,185px)] uppercase leading-[0.88] md:leading-none font-humaneMedium text-white"
				/>
				<div className="flex w-full md:w-auto items-end justify-between gap-4">
					<h1 className="text-[clamp(0.76rem,3vw,0.92rem)] md:text-[clamp(0.85rem,1.5vw,1.35rem)] font-helveticaNeue leading-[1.05] md:leading-[0.95] text-white uppercase text-left md:text-right">
					Experienced{" "}
					<span className="text-[clamp(1rem,3.9vw,1.25rem)] md:text-[clamp(1.2rem,2.2vw,2rem)] font-bodoniseventytwo leading-[0.9] lowercase">
						voices{" "}
					</span>
					from the <br />
					entrepreneurial{" "}
					<span className="text-[clamp(1rem,3.9vw,1.25rem)] md:text-[clamp(1.2rem,2.2vw,2rem)] font-bodoniseventytwo leading-[0.9] lowercase">
						{" "}
						ecosystem <br />
					</span>
					shaping{" "}
					<span className="text-[clamp(1rem,3.9vw,1.25rem)] md:text-[clamp(1.2rem,2.2vw,2rem)] font-bodoniseventytwo leading-[0.9] lowercase">
						tomorrow.
					</span>
				</h1>
				</div>
			</div>
			<div className="slider-container nes-marquee-wrap w-full overflow-hidden">
				<div className="nes-marquee-track">
					{speakerLoopItems.map((item, idx) => (
						<div
							key={`${item.id}-${idx}`}
							className="w-[100vw] lg:w-[50vw] xl:w-[33.333vw] shrink-0 h-[62svh] min-h-[420px] max-h-[820px] md:h-[clamp(26rem,58vw,52rem)] md:max-h-none cursor-pointer relative overflow-hidden"
							style={{
								background: item.color,
							}}>
							<Image
								src={item.img}
								alt={item.title}
								fill
								loading="lazy"
								sizes="(max-width: 1024px) 100vw, (max-width: 1490px) 50vw, 33vw"
								className="w-full h-full object-cover object-bottom"
							/>
							<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
							<div className="absolute w-full h-full p-[clamp(1rem,2.2vw,2rem)]">
								<div className="w-full h-full flex flex-col justify-end items-center">
									<div className="flex w-full items-center justify-between gap-[clamp(0.5rem,1vw,1rem)] flex-col text-center">
										<div className="flex flex-col gap-2">
											<h2 className="text-[clamp(2.8rem,12vw,4.5rem)] md:text-[min(7.5vw,105px)] uppercase tracking-wide leading-[0.82] text-white font-humaneMedium drop-shadow-md">
												{item.title}
											</h2>
										</div>
										<div className="flex items-end justify-end">
											<p
												className={`text-[clamp(0.68rem,2.6vw,0.85rem)] md:text-[clamp(0.7rem,1.05vw,0.95rem)] leading-tight font-helveticaNeue tracking-tight py-[clamp(0.3rem,0.55vw,0.5rem)] px-[clamp(0.75rem,1.2vw,1.1rem)] rounded-full uppercase ${
													item.id === 1 ? "text-white" : "text-[#1c1c1c]"
												}`}
												style={{
													background: item.color,
												}}>
												{item.btn}
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
				<Sticky />
			</div>
			<div className="w-full grid grid-cols-2 md:flex md:items-center md:justify-center px-4 md:px-[clamp(1rem,2.8vw,2.5rem)] py-8 md:py-[clamp(2.5rem,5.5vw,4.5rem)] gap-y-6 gap-x-4 md:gap-[clamp(1.25rem,4vw,4rem)]">
				<div className="flex items-end justify-center">
					<div>
						<h2 className="text-[clamp(3.2rem,14vw,4.5rem)] md:text-[min(7.5vw,110px)] uppercase tracking-wide leading-[0.8] text-[#D6B56D] font-humaneMedium">
							6
						</h2>
					</div>
					<div>
						<p className="text-[clamp(0.65rem,2.4vw,0.85rem)] md:text-[clamp(0.65rem,1vw,0.95rem)] leading-tight font-helveticaNeue tracking-tight py-1 px-2 uppercase text-white/50">
							Guest <br /> Speakers
						</p>
					</div>
				</div>
				<div className="flex items-end justify-center">
					<div>
						<h2 className="text-[clamp(3.2rem,14vw,4.5rem)] md:text-[min(7.5vw,110px)] uppercase tracking-wide leading-[0.8] text-[#18A66A] font-humaneMedium">
							IDEAS
						</h2>
					</div>
					<div>
						<p className="text-[clamp(0.65rem,2.4vw,0.85rem)] md:text-[clamp(0.65rem,1vw,0.95rem)] leading-tight font-helveticaNeue tracking-tight py-1 px-2 uppercase text-white/50">
							That <br /> Inspire
						</p>
					</div>
				</div>
				<div className="flex items-end justify-center">
					<div>
						<h2 className="text-[clamp(3.2rem,14vw,4.5rem)] md:text-[min(7.5vw,110px)] uppercase tracking-wide leading-[0.8] text-[#D6B56D] font-humaneMedium">
							INSIGHT
						</h2>
					</div>
					<div>
						<p className="text-[clamp(0.65rem,2.4vw,0.85rem)] md:text-[clamp(0.65rem,1vw,0.95rem)] leading-tight font-helveticaNeue tracking-tight py-1 px-2 uppercase text-white/50">
							From <br /> Leaders
						</p>
					</div>
				</div>
				<div className="flex items-end justify-center">
					<div>
						<h2 className="text-[clamp(3.2rem,14vw,4.5rem)] md:text-[min(7.5vw,110px)] uppercase tracking-wide leading-[0.8] text-white font-humaneMedium">
							IMPACT
						</h2>
					</div>
					<div>
						<p className="text-[clamp(0.65rem,2.4vw,0.85rem)] md:text-[clamp(0.65rem,1vw,0.95rem)] leading-tight font-helveticaNeue tracking-tight py-1 px-2 uppercase text-white/50">
							Beyond <br /> Limits
						</p>
					</div>
				</div>
			</div>
			<div className="w-full flex items-center justify-center pt-2 pb-[clamp(2.75rem,5.5vw,4.5rem)]">
				<Button title="REGISTER" className="px-7 py-3 text-sm md:text-lg" onClick={openRegister} />
			</div>
		</motion.div>
	);
}