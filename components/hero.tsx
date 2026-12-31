"use client";
// import { Eye } from "@/components";
import { motion, MotionValue, useTransform } from "framer-motion";
import { useAuth } from "./auth-provider";

export default function Hero({
	scrollYProgress,
}: {
	scrollYProgress: MotionValue<number>;
}) {
	const { openRegister } = useAuth();
	const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
	const rotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
	return (
		<motion.div
			id="home"
			style={{ scale, rotate }}
			className="w-full h-[100svh] bg-heroColor sticky top-0 left-0 overflow-hidden will-change-transform">
		<motion.div
			aria-hidden="true"
			initial={{ clipPath: "inset(0 100% 0 0)" }}
			animate={{ clipPath: "inset(0 0% 0 0)" }}
			transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
			className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat will-change-[clip-path]"
			style={{ backgroundImage: "url('/background.svg')" }}
		/>

		{/* Giant NES title behind the human */}
		<div className="absolute top-[42%] md:top-1/2 left-1/2 z-10 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center">
				<h1 className="text-[96vw] md:text-[45vw] uppercase leading-[0.82] md:leading-none tracking-[-5] font-humaneMedium text-white relative">
					<span className="pointer-events-none select-none">nes</span>
				</h1>
			</div>

			{/* Human anchored flush at the bottom of the hero */}
			<motion.img
				src="/eye1.svg"
				alt=""
				aria-hidden="true"
				width={900}
				height={715}
				fetchPriority="high"
				decoding="async"
				initial={{ clipPath: "inset(0 0 100% 0)" }}
				animate={{ clipPath: "inset(0 0 0 0)" }}
				transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
				className="pointer-events-none absolute -bottom-10 md:-bottom-14 left-1/2 z-[15] h-[min(52svh,130vw)] max-w-none md:h-[min(65vh,40.5vw)] md:max-h-[584px] w-auto md:max-w-[80vw] -translate-x-1/2 object-contain object-bottom will-change-[clip-path]"
			/>

			{/* Desktop rotating Register badge layered above the human */}
			<div className="hidden md:flex pointer-events-none absolute top-1/2 left-1/2 z-30 -translate-y-1/2 -translate-x-1/2 flex-col items-center">
				<div className="text-[45vw] uppercase leading-none tracking-[-5] font-humaneMedium relative">
					<span aria-hidden="true" className="invisible select-none">nes</span>
					<button
						type="button"
						onClick={openRegister}
						aria-label="Register for NES 2027"
						className="absolute bottom-[clamp(1.2rem,7.8vw,7rem)] -right-[clamp(2.5rem,15.5vw,14rem)] z-30 pointer-events-auto cursor-pointer border-0 bg-transparent p-0 transition-transform hover:scale-105 active:scale-95">
						<div className="relative pointer-events-none">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={"/circlerotation.svg"}
								alt="Rotating green register badge"
								width={1430}
								height={1100}
								decoding="async"
								className="nes-spin-6s block h-auto w-[clamp(10rem,24.3vw,21.875rem)]"
							/>
							<span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(1.5rem,3.5vw,3.125rem)] uppercase leading-tight font-humaneMedium text-black tracking-wide">
								Register
							</span>
						</div>
					</button>
				</div>
			</div>

			{/* Mobile rotating Register badge anchored safely inside viewport */}
			<button
				type="button"
				onClick={openRegister}
				aria-label="Register for NES 2027"
				className="md:hidden absolute bottom-[clamp(7.5rem,21svh,11rem)] right-4 z-30 pointer-events-auto cursor-pointer border-0 bg-transparent p-0 transition-transform active:scale-95">
				<div className="relative pointer-events-none">
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src={"/circlerotation.svg"}
						alt="Rotating green register badge"
						width={1430}
						height={1100}
						decoding="async"
						className="nes-spin-6s block h-auto w-[108px]"
					/>
					<span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[20px] uppercase leading-tight font-humaneMedium text-black tracking-wide">
						Register
					</span>
				</div>
			</button>

            <div className="pointer-events-none absolute bottom-0 md:bottom-5 left-1/2 z-20 w-full -translate-x-1/2 bg-gradient-to-t from-black/85 via-black/50 to-transparent md:bg-none px-5 pt-16 pb-[clamp(1.35rem,3svh,2rem)] md:px-4 md:py-0 text-center">
                    <h1 className="text-[clamp(0.78rem,3.3vw,0.95rem)] md:text-[18px] font-helveticaNeue leading-snug md:leading-tight text-white uppercase drop-shadow-sm md:drop-shadow-none">
                        NES is where ambitious minds build{" "}
                        <span className="text-[clamp(1rem,4.2vw,1.25rem)] md:text-[24px] font-bodoniseventytwo leading-tight lowercase text-[#D6B56D]">
                        empires
                        </span>
                        , connect with visionaries, <br className="hidden sm:inline" /> and turn bold{" "}
                        <span className="text-[clamp(1rem,4.2vw,1.25rem)] md:text-[24px] font-bodoniseventytwo leading-tight lowercase text-[#18A66A]">
                        ideas
                        </span>
                        {" "}into reality.
                    </h1>
            </div>
			<div className="pointer-events-none absolute -top-8 -right-8 md:-top-20 md:-right-20 w-[7rem] opacity-70 md:opacity-100 md:w-auto z-10">
				<motion.img
					src={"/linedraw.svg"}
					alt="right eye"
					width={300}
					height={300}
					className="w-full h-full rotate-[110deg]"
				/>
			</div>
			<div className="pointer-events-none absolute bottom-24 -left-8 md:bottom-20 md:-left-20 w-[7rem] opacity-70 md:opacity-100 md:w-auto z-10">
				<motion.img
					src={"/linedraw.svg"}
					alt="right eye"
					width={300}
					height={300}
					className="w-full h-full"
				/>
			</div>
		</motion.div>
	);
}