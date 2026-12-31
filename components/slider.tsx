"use client";
import "swiper/css";
import "swiper/css/free-mode";
import { Suspense } from "react";
import Image from "next/image";
import { Sticky } from "@/components";
import { eventItems } from "@/constants";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Slider() {
	return (
		<div className="slider-container w-full flex flex-col gap-10">
			<div className="w-full">
				<div className="overflow-hidden">
					<Suspense
						fallback={
							<div
								aria-hidden="true"
								className="h-[64svh] min-h-[420px] max-h-[800px] md:h-[clamp(24rem,52vw,48rem)] w-full bg-eventBgColor"
							/>
						}>
					<Swiper
						className="swiper-marquee"
						modules={[Autoplay, FreeMode]}
						loop
						grabCursor
						speed={3500}
						autoplay={{
							delay: 0,
							disableOnInteraction: false,
							pauseOnMouseEnter: false,
						}}
						freeMode={{
							enabled: true,
							momentum: false,
						}}
						onSwiper={(swiper) => {
							swiper.autoplay?.start();
						}}
						breakpoints={{
							0: {
								slidesPerView: 1,
								spaceBetween: 0,
							},
							400: {
								slidesPerView: 1,
								spaceBetween: 0,
							},
							768: {
								slidesPerView: 1,
								spaceBetween: 0,
							},
							1024: {
								slidesPerView: 2,
								spaceBetween: 0,
							},
							1490: {
								slidesPerView: 3,
								spaceBetween: 0,
							},
						}}>
						{eventItems.map((item) => (
							<SwiperSlide key={item.id}>
								<div className="swiper-slide relative h-[64svh] min-h-[420px] max-h-[800px] md:h-[clamp(24rem,52vw,48rem)] md:max-h-none cursor-pointer overflow-hidden">
									<Image
										src={item.src}
										alt={item.title1}
										width={1000}
										height={1000}
										loading="lazy"
										sizes="(max-width: 1024px) 100vw, (max-width: 1490px) 50vw, 33vw"
										className="w-full h-full object-cover"
									/>
									<div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75" />
									<div className="absolute top-0 w-full h-full p-[clamp(1rem,2.2vw,2rem)]">
										<div className="w-full h-full flex flex-col justify-between">
											<div className="flex w-full items-start justify-between gap-2">
												<div className="flex flex-col gap-2">
													<h2
														className="text-[clamp(0.8rem,3.2vw,1.1rem)] md:text-[clamp(0.85rem,1.4vw,1.25rem)] uppercase leading-[0.95] drop-shadow-sm"
														style={{ color: item.color }}>
														{item.heading1}
														<br />
														{item.heading2}
													</h2>
														
												</div>
												<div className="flex items-end justify-end">
													<p
														className="text-[clamp(0.65rem,2.5vw,0.85rem)] md:text-[clamp(0.65rem,1.1vw,1rem)] leading-tight font-helveticaNeue tracking-tight border-[1.5px] bg-black/25 py-[clamp(0.2rem,0.3vw,0.3rem)] px-[clamp(0.6rem,0.9vw,0.85rem)] rounded-full uppercase"
														style={{
															color: item.color,
															borderColor: item.color,
														}}>
														{item.btn}
													</p>
												</div>
											</div>
											<div className="flex w-full items-start justify-between gap-2">
												<div className="flex flex-col gap-2">
													<h2 className="text-[clamp(3.2rem,14vw,5.5rem)] md:text-[clamp(2.5rem,6.25vw,5.625rem)] uppercase tracking-wide leading-[0.82] text-white font-humaneMedium drop-shadow-md">
														{item.title1}
														<br />
														{item.title2}
													</h2>
												</div>
											</div>
										</div>
									</div>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
					</Suspense>
				</div>
			</div>
			<Sticky />
		</div>
	);
}
