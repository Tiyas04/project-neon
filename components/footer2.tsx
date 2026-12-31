"use client";

import { AnimatedText } from "@/components";
import { motion } from "framer-motion";
import Image from "next/image";
import { logo, nitRkl } from "@/public";

export default function Footer2() {
	return (
		<div id="get-in-touch" className="w-full bg-greenColor pt-12 md:pt-[clamp(4.5rem,7.5vw,6rem)] overflow-hidden">
			<div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-[clamp(2rem,3vw,2.5rem)] px-5 md:px-[clamp(1rem,2.8vw,2.5rem)] pb-10 md:pb-[clamp(2.5rem,5vw,4.5rem)] md:min-h-[75svh]">
				<div className="w-full md:w-1/2 flex flex-col justify-between gap-3 md:gap-[clamp(1rem,2vw,1.75rem)] relative md:h-full">
					<div className="flex flex-col">
						<AnimatedText
							text="Get In"
							className="text-[clamp(3.6rem,16vw,5.2rem)] md:text-[min(12.2vw,190px)] text-[#1c1c1c] overflow-hidden leading-[0.85]"
						/>
						<AnimatedText
							text="Touch."
							className="text-[clamp(3.6rem,16vw,5.2rem)] md:text-[min(12.2vw,190px)] text-[#1c1c1c] overflow-hidden leading-[0.85]"
						/>
					</div>

					<div className="w-full flex justify-start md:justify-end items-end">
						<motion.p className="w-full md:w-[68%] lg:w-1/2 leading-snug text-[clamp(0.85rem,3.4vw,1rem)] md:text-[clamp(0.85rem,1.15vw,1.1rem)] uppercase font-helveticaNeue text-[#1c1c1c]">
							Have questions about NES 2027? Reach out to our team.
							We&apos;re here to help you.
						</motion.p>
					</div>
				</div>

				<div className="w-full md:w-1/2 md:h-full flex flex-col justify-center items-start gap-6 md:gap-[clamp(1.5rem,2.8vw,2.5rem)]">
					<div className="w-full border-b border-[#1c1c1c]/30 pb-5 md:pb-[clamp(1.25rem,2.2vw,2rem)]">
						<AnimatedText
							text="Email"
							className="text-[clamp(3rem,13vw,4rem)] md:text-[min(10.8vw,160px)] text-[#1c1c1c] leading-[0.85] overflow-hidden"
						/>
						<a
							href="mailto:nes@ecellnitrkl.in"
							className="mt-2 inline-block font-helveticaNeue text-[clamp(0.95rem,3.8vw,1.15rem)] md:text-[clamp(0.95rem,1.4vw,1.25rem)] text-[#1c1c1c] underline underline-offset-4 break-all">
							nes@ecellnitrkl.in
						</a>
					</div>

					<div className="w-full">
						<AnimatedText
							text="Phone"
							className="text-[clamp(3rem,13vw,4rem)] md:text-[min(10.8vw,160px)] text-[#1c1c1c] leading-[0.85] overflow-hidden"
						/>

						<div className="mt-3 md:mt-[clamp(0.75rem,1.4vw,1.25rem)] flex flex-col gap-2.5 md:gap-[clamp(0.6rem,1.2vw,1.1rem)] font-helveticaNeue text-[clamp(0.9rem,3.6vw,1.05rem)] md:text-[clamp(0.88rem,1.25vw,1.125rem)] uppercase text-[#1c1c1c]">
							<a href="tel:+918766674949">
								+91 87666 74949 — Dipanshu
							</a>
							<a href="tel:+916397151191">
								+91 63971 51191 — Aryan
							</a>
							<a href="tel:+918602886203">
								+91 86028 86203 — Harshvardhan
							</a>
						</div>
					</div>
				</div>
			</div>
			<footer className="bg-[#111111] px-[clamp(1rem,5vw,4.5rem)] text-white">
				<div className="flex min-h-[clamp(4rem,7.8vw,7rem)] flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 py-5 text-center sm:text-left">
					<p className="font-helveticaNeue text-xs sm:text-sm">
						@National Entrepreneurship Summit (NES)
					</p>
					<div className="flex items-center gap-4 shrink-0">
						<Image
							src={nitRkl}
							alt="NIT Rourkela"
							width={56}
							height={56}
							className="h-9 w-9 object-contain"
						/>
						<span aria-hidden="true" className="h-8 w-px bg-white/25" />
						<Image
							src={logo}
							alt="NES"
							width={123}
							height={56}
							className="h-7 w-auto object-contain"
						/>
					</div>
				</div>
				</footer>
		</div>
	);
}
