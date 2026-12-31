"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiMenu, FiShield, FiUser, FiX } from "react-icons/fi";
import { logo } from "@/public";
import { Button, Menu } from "@/components";
import { navItemss, socialItem } from "@/constants";
import { useAuth } from "./auth-provider";

export default function Navbar() {
	const { user, registration, loading, openLogin, openRegister } = useAuth();
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const canAccessPortal =
		user?.role === "admin" || user?.role === "registration-team";

	const registerLabel =
		registration?.status === "accepted"
			? "Registered"
			: registration?.status === "pending"
			? "Pending"
			: registration?.status === "rejected"
			? "Rejected"
			: "Register";

	useEffect(() => {
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === "Escape") setMobileMenuOpen(false);
		};
		window.addEventListener("keydown", handleEscape);
		return () => window.removeEventListener("keydown", handleEscape);
	}, []);

	return (
		<>
			<div className="fixed top-0 left-0 w-full flex justify-between items-center py-[clamp(0.65rem,1.2vw,1.1rem)] px-[clamp(0.85rem,2.8vw,2.5rem)] z-[100] bg-black/35 md:bg-transparent md:backdrop-blur-sm gap-2">
				<div className="flex flex-col gap-0.5 shrink-0">
					<Link href="/" onClick={() => setMobileMenuOpen(false)}>
						<Image
							src={logo}
							alt="logo"
							width={180}
							height={180}
							priority
							className="w-[clamp(5.4rem,10vw,9.5rem)] h-auto"
						/>
					</Link>
					<Link
						href="/"
						onClick={() => setMobileMenuOpen(false)}
						className="text-[clamp(0.55rem,0.85vw,0.8rem)] uppercase text-white/90 font-medium tracking-tight leading-tight font-helveticaNeue">
						By E-Cell
					</Link>
				</div>

				{/* Desktop signature pull-down menu */}
				<div className="hidden md:block">
					<Menu />
				</div>

				<div className="flex flex-nowrap items-center justify-end gap-1.5 sm:gap-2 shrink-0">
					{canAccessPortal && (
						<Link
							href="/portal"
							className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap px-[clamp(0.6rem,1.1vw,1rem)] py-[clamp(0.3rem,0.5vw,0.45rem)] text-[clamp(0.62rem,0.9vw,0.85rem)] border-[1.5px] border-nes-gold bg-nes-gold/15 rounded-full text-nes-gold leading-tight tracking-tight uppercase font-medium font-helveticaNeue transition hover:bg-nes-gold hover:text-nes-dark">
							<FiShield size={13} />
							Portal
						</Link>
					)}

					{loading ? (
						<div className="h-[clamp(1.75rem,2.4vw,2.2rem)] w-[clamp(3.6rem,7.2vw,6.5rem)] animate-pulse rounded-full border border-white/30 bg-white/10" />
					) : user ? (
						<button
							type="button"
							onClick={openLogin}
							className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-white/80 bg-nes-dark/80 pl-1 pr-2 sm:pr-3.5 py-1 text-white font-helveticaNeue transition hover:border-nes-gold">
							{user.avatar_url ? (
								// eslint-disable-next-line @next/next/no-img-element
								<img
									src={user.avatar_url}
									alt={user.name}
									referrerPolicy="no-referrer"
									className="h-5 w-5 sm:h-6 sm:w-6 rounded-full object-cover border border-nes-gold"
								/>
							) : (
								<span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-nes-emerald text-nes-gold">
									<FiUser size={12} />
								</span>
							)}
							<span className="max-w-[54px] sm:max-w-[110px] truncate text-[10px] sm:text-xs uppercase font-medium tracking-tight">
								{user.name.split(" ")[0]}
							</span>
						</button>
					) : (
						<Button
							title="Login"
							className="px-2.5 py-1.5 text-[10px] sm:px-4 sm:py-2 sm:text-xs"
							onClick={openLogin}
						/>
					)}

					<Button
						title={registerLabel}
						className="px-2.5 py-1.5 text-[10px] sm:px-4 sm:py-2 sm:text-xs"
						onClick={openRegister}
					/>

					{/* Mobile hamburger button */}
					<button
						type="button"
						onClick={() => setMobileMenuOpen((prev) => !prev)}
						aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
						aria-expanded={mobileMenuOpen}
						className="md:hidden inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-white/85 bg-[#b3eb16] text-[#1c1c1c] transition active:scale-95">
						{mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
					</button>
				</div>
			</div>

			{/* Mobile navigation drawer */}
			<div
				className={`md:hidden fixed inset-0 z-[95] transition-opacity duration-300 ${
					mobileMenuOpen
						? "pointer-events-auto opacity-100"
						: "pointer-events-none opacity-0"
				}`}>
				<div
					className="absolute inset-0 bg-black/65"
					onClick={() => setMobileMenuOpen(false)}
				/>
				<nav
					className={`absolute top-0 left-0 right-0 bg-[#b3eb16] px-6 pt-24 pb-8 rounded-b-[32px] shadow-2xl transition-transform duration-300 ease-out ${
						mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
					}`}>
					<div className="flex flex-col">
						{navItemss.map((item) => (
							<Link
								key={item.id}
								href={item.href}
								onClick={() => setMobileMenuOpen(false)}
								className="border-b border-[#1c1c1c]/20 py-3 font-humaneMedium text-4xl uppercase leading-none tracking-wide text-[#1c1c1c] transition active:opacity-60">
								{item.title}
							</Link>
						))}
						{canAccessPortal && (
							<Link
								href="/portal"
								onClick={() => setMobileMenuOpen(false)}
								className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#1c1c1c] px-5 py-2.5 font-helveticaNeue text-xs font-semibold uppercase tracking-widest text-nes-gold">
								<FiShield size={14} />
								Admin Portal
							</Link>
						)}
					</div>
					<div className="mt-6 flex items-center justify-between">
						<span className="font-helveticaNeue text-[11px] font-medium uppercase tracking-widest text-[#1c1c1c]/70">
							NES 2027 • E-Cell NITR
						</span>
						<div className="flex items-center gap-3">
							{socialItem.map((item) => (
								<Image
									key={item.id}
									src={item.src}
									alt="social link"
									width={22}
									height={22}
									className="opacity-70"
								/>
							))}
						</div>
					</div>
				</nav>
			</div>
		</>
	);
}
