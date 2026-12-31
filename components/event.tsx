import { Slider } from "@/components";
import { motion, MotionValue, useTransform } from "framer-motion";

export default function Event({
	scrollYProgress,
}: {
	scrollYProgress: MotionValue<number>;
}) {
	const rotate = useTransform(scrollYProgress, [0, 1], [5, 0]);
	const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
	return (
		<motion.div
			id="events"
			style={{ scale, rotate }}
			className="sticky left-0 top-0 flex min-h-fit md:min-h-[100svh] w-full flex-col justify-between bg-eventBgColor overflow-hidden will-change-transform">
			<div className="flex w-full flex-col md:flex-row items-start md:items-center justify-between gap-2 md:gap-[clamp(0.75rem,1.4vw,1.25rem)] px-[clamp(1rem,2.8vw,2.5rem)] pt-[clamp(5rem,10vw,8.5rem)] pb-[clamp(0.85rem,2vw,1.75rem)]">
				<span className="flex text-[clamp(4.2rem,19vw,5.5rem)] md:text-[clamp(3.6rem,13.9vw,12rem)] uppercase leading-[0.88] font-humaneMedium text-white">
					{"events".split("").map((item: string, i: number) => (
						<motion.p
							initial={{ y: "100%" }}
							whileInView={{ y: 0 }}
							transition={{
								delay: i * 0.05,
								duration: 0.5,
								ease: [0.4, 0, 0.2, 1],
							}}
							viewport={{ once: true }}
							key={i}>
							{item}
						</motion.p>
					))}
				</span>
				<div className="flex w-full md:w-auto items-end justify-between gap-4">
					<h1 className="text-[clamp(0.78rem,3.1vw,0.95rem)] md:text-[clamp(0.85rem,1.5vw,1.35rem)] font-helveticaNeue leading-[1.05] md:leading-[0.95] text-white uppercase text-left md:text-right">
  Where bold ideas meet <br /> the{" "}
  <span className="text-[clamp(1.05rem,4.2vw,1.3rem)] md:text-[clamp(1.2rem,2.2vw,2rem)] font-bodoniseventytwo leading-[0.9] lowercase text-nes-gold">
    visionary minds
  </span>
  <br />
  shaping the future of{" "}
  <span className="text-[clamp(1.05rem,4.2vw,1.3rem)] md:text-[clamp(1.2rem,2.2vw,2rem)] font-bodoniseventytwo leading-[0.9] lowercase text-nes-green">
    business.
  </span>
</h1>
					<span className="md:hidden shrink-0 rounded-full border border-nes-gold/60 bg-nes-gold/10 px-3 py-1 font-helveticaNeue text-[10px] font-medium uppercase tracking-widest text-nes-gold">
						Swipe →
					</span>
				</div>
			</div>
			<Slider />
		</motion.div>
	);
}
