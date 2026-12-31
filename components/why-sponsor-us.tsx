
"use client";

import { AnimatedText } from "@/components";
import { motion } from "framer-motion";

export default function WhySponsorUs() {
	return (
		<>
			<div id="why-sponsor-us" className="w-full min-h-fit md:h-[100svh] bg-greenColor pt-12 pb-10 md:pt-[clamp(5rem,8vw,6.5rem)] md:pb-[clamp(2.5rem,4vw,3.5rem)] overflow-hidden">
				<div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-[clamp(1.75rem,3vw,2.5rem)] px-5 md:px-[clamp(1rem,2.8vw,2.5rem)] h-full">
					<div className="w-full md:w-1/2 flex flex-col justify-between gap-3 md:gap-[clamp(1rem,2vw,1.75rem)] relative md:h-full">
						<div className="flex flex-col items-center md:items-start text-center md:text-left">
							<AnimatedText
								text="Why Sponsor"
								className="text-[clamp(3.6rem,17vw,4.75rem)] md:text-[min(12.2vw,185px)] text-[#1c1c1c] overflow-hidden leading-[0.85]"
							/>
							<AnimatedText
								text="NES 2027 ?"
								className="text-[clamp(3.6rem,17vw,4.75rem)] md:text-[min(12.2vw,185px)] text-[#1c1c1c] overflow-hidden leading-[0.85]"
							/>
						</div>

						<div className="w-full flex justify-center md:justify-end items-end">
							<motion.p className="w-full md:w-[70%] lg:w-1/2 text-center md:text-left leading-snug text-[clamp(0.85rem,3.4vw,1rem)] md:text-[clamp(0.85rem,1.1vw,1.08rem)] uppercase font-helveticaNeue text-[#1c1c1c]">
								Connect your brand with innovators, entrepreneurs, and the
								next generation of leaders.
							</motion.p>
						</div>
					</div>

					<div className="w-full md:w-1/2 md:h-full flex flex-col justify-center items-center">
						<AnimatedText
							text="Visibility"
							className="text-[clamp(3.4rem,16vw,4.75rem)] md:text-[min(10.8vw,160px)] text-[#1c1c1c] leading-[0.86] overflow-hidden justify-center"
						/>
						<AnimatedText
							text="Talent"
							className="text-[clamp(3.4rem,16vw,4.75rem)] md:text-[min(10.8vw,160px)] text-[#1c1c1c] leading-[0.86] overflow-hidden justify-center"
						/>
						<AnimatedText
							text="Innovation"
							className="text-[clamp(3.4rem,16vw,4.75rem)] md:text-[min(10.8vw,160px)] text-[#1c1c1c] leading-[0.86] overflow-hidden justify-center"
						/>
						<AnimatedText
							text="Opportunity"
							className="text-[clamp(3.4rem,16vw,4.75rem)] md:text-[min(10.8vw,160px)] text-[#1c1c1c] leading-[0.86] overflow-hidden justify-center"
						/>
					</div>
				</div>
			</div>
		</>
	);
}
