"use client";

export default function Button({
	title,
	className = "px-[clamp(0.6rem,1.1vw,1rem)] py-[clamp(0.28rem,0.55vw,0.5rem)] text-[clamp(0.55rem,0.97vw,0.875rem)]",
	onClick,
	type = "button",
}: {
	title: string;
	className?: string;
	onClick?: () => void;
	type?: "button" | "submit" | "reset";
}) {
	return (
		<button
			type={type}
			onClick={onClick}
			className={`${className} whitespace-nowrap border-[clamp(1px,0.14vw,2px)] outline-none border-white rounded-full text-white leading-tight tracking-tight uppercase font-medium font-helveticaNeue transition hover:bg-white hover:text-[#071A17] cursor-pointer`}>
			{title}
		</button>
	);
}