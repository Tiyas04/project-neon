
"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import AnimatedText from "./animated-text";
import { faqItems } from "@/constants";

export default function FAQs() {
	const sectionRef = useRef<HTMLElement | null>(null);
	const [activeIndex, setActiveIndex] = useState<number | null>(0);
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end start"],
	});
	const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);
	const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [2, 0, -2]);

	return (
		<motion.section
			id="faqs"
			ref={sectionRef}
			style={{ scale, rotate }}
			className="relative w-full overflow-hidden bg-[#071A17] px-[clamp(0.9rem,4.4vw,4rem)] py-[clamp(3rem,10vw,9rem)] text-[#F2EEE5]"
		>

			{/* Background typography */}
			<div className="pointer-events-none absolute -right-10 top-20 select-none font-humaneMedium text-[35vw] leading-none text-[#0D3027]/50">
				?
			</div>

			{/* Header */}
			<div className="relative z-10 mb-[clamp(2rem,5.5vw,5rem)] flex flex-col sm:flex-row sm:items-end justify-between gap-[clamp(1rem,2.5vw,2.5rem)]">
				<div>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.7 }}
						className="mb-[clamp(0.4rem,1.2vw,1rem)] font-helveticaNeue text-[clamp(0.68rem,2vw,0.875rem)] uppercase tracking-[0.25em] text-[#D6B56D]"
					>
						Frequently Asked Questions
					</motion.p>

					<div className="overflow-hidden">
						<AnimatedText
							text="The Answers"
							className="text-[clamp(3.6rem,14vw,14rem)] uppercase leading-[0.78] text-[#F2EEE5]"
						/>
					</div>
				</div>

				<motion.p
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.2 }}
					className="max-w-sm font-helveticaNeue text-[clamp(0.8rem,2.2vw,1rem)] uppercase leading-relaxed tracking-wide text-[#A6B6AD]"
				>
					Everything you need to know about the
					National Entrepreneurship Summit.
				</motion.p>
			</div>

			{/* FAQ list */}
			<div className="relative z-10 space-y-3">
				{faqItems.map((item, index) => {
					const isOpen = activeIndex === index;

					return (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 100 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{
								duration: 0.7,
								delay: index * 0.18,
								ease: [0.22, 1, 0.36, 1],
							}}
							className="rounded-2xl bg-white/[0.03] px-4 sm:px-[clamp(1rem,1.9vw,1.75rem)]"
						>
							<button
								onClick={() =>
									setActiveIndex(isOpen ? null : index)
								}
								className="group flex w-full items-center justify-between gap-4 sm:gap-[clamp(0.75rem,1.7vw,1.5rem)] py-5 sm:py-[clamp(1.25rem,2.8vw,2.5rem)] text-left"
								aria-expanded={isOpen}
							>
								<div className="flex items-start gap-3 sm:gap-[clamp(1rem,2.8vw,2.5rem)]">
									<span
										className={`pt-1 sm:pt-[clamp(0.15rem,0.55vw,0.5rem)] font-helveticaNeue text-xs sm:text-[clamp(0.7rem,0.97vw,0.875rem)] transition-colors duration-300 ${
											isOpen
												? "text-[#D6B56D]"
												: "text-[#A6B6AD]"
										}`}
									>
										{String(index + 1).padStart(2, "0")}
									</span>

									<h3
										className={`max-w-4xl font-humaneMedium text-[clamp(1.85rem,5vw,5rem)] uppercase leading-[0.9] transition-colors duration-300 ${
											isOpen
												? "text-[#F2EEE5]"
												: "text-[#A6B6AD] group-hover:text-[#F2EEE5]"
										}`}
									>
										{item.question}
									</h3>
								</div>

								<motion.span
									animate={{
										rotate: isOpen ? 45 : 0,
										color: isOpen ? "#D6B56D" : "#A6B6AD",
									}}
									transition={{ duration: 0.35 }}
									className="shrink-0 font-helveticaNeue text-2xl sm:text-[clamp(1.5rem,2.5vw,2.25rem)] font-light"
								>
									+
								</motion.span>
							</button>

							<AnimatePresence initial={false}>
								{isOpen && (
									<motion.div
										initial={{ height: 0, opacity: 0 }}
										animate={{ height: "auto", opacity: 1 }}
										exit={{ height: 0, opacity: 0 }}
										transition={{
											height: {
												duration: 0.5,
												ease: [0.22, 1, 0.36, 1],
											},
											opacity: { duration: 0.3 },
										}}
										className="overflow-hidden"
									>
										<div className="flex pb-5 pl-7 sm:pb-[clamp(1.25rem,2.8vw,2.5rem)] sm:pl-[clamp(2rem,5.5vw,5rem)]">
											<motion.p
												initial={{ y: 20 }}
												animate={{ y: 0 }}
												transition={{ duration: 0.4, delay: 0.1 }}
												className="max-w-3xl font-helveticaNeue text-sm sm:text-[clamp(0.9rem,1.25vw,1.125rem)] leading-relaxed text-[#A6B6AD]"
											>
												{item.answer}
											</motion.p>
										</div>
									</motion.div>
								)}
							</AnimatePresence>
						</motion.div>
					);
				})}
			</div>

		</motion.section>
	);
}
