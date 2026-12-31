"use client";

import Image from "next/image";
import { teamItems } from "@/constants";
import { AnimatedText } from "@/components";

const teamLoopItems = [...teamItems, ...teamItems];

export default function TheTeam() {
	return (
		<section id="our-team" className="w-full bg-[#010101] py-24 text-white overflow-hidden">
			<div className="px-6 sm:px-10">
				<AnimatedText
					text="Our Team"
					className="text-[clamp(4rem,10vw,8rem)] leading-[0.82] text-white"
				/>
			</div>
			<div className="nes-marquee-wrap mt-12 overflow-hidden">
				<div className="nes-marquee-track-slow">
					{teamLoopItems.map((member, idx) => (
						<div
							key={`${member.id}-${idx}`}
							className="w-[100vw] sm:w-[50vw] lg:w-[33.333vw] xl:w-[25vw] shrink-0 sm:pr-4">
							<article className="relative h-[min(65vh,680px)] min-h-[400px] overflow-hidden">
								<Image
									src={member.img}
									alt={member.title}
									fill
									loading="lazy"
									sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1490px) 33vw, 25vw"
									className="object-cover"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
								<div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-6 sm:p-8">
									<h2 className="font-humaneMedium text-6xl uppercase leading-[0.85] sm:text-7xl">
										{member.title}
									</h2>
									<p
										className="rounded-full border px-4 py-2 font-helveticaNeue text-sm uppercase leading-tight"
										style={{
											borderColor: member.color,
											color: member.color,
										}}>
										{member.btn}
									</p>
								</div>
							</article>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
