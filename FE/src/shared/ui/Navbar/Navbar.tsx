import { useState } from "react";
import { navLinks } from "./data";
import ThemeToggle from "../ThemeToggle";
import logoSmk from '../../../assets/Logosmkn8jember.png';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
	const [open, setOpen] = useState(false);

	const navAnimation = `
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `;
	return (
		<>
			{/* Mobile Overlay */}
			{open && (
				<div
					className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
					onClick={() => setOpen(false)}
				/>
			)}

			<nav className="fixed top-0 w-full z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200/30 dark:border-gray-700/30">
				<div className="max-w-7xl mx-auto px-4 sm:px-6">
					<div className="flex justify-between items-center h-16">

						<a
							href="/"
							className="flex items-center gap-3 flex-shrink-0"
							aria-label="Go to homepage"
						>
							<img src={logoSmk} alt="SMKN 8 Jember Logo" className="w-8 md:w-10" />
							<div className="hidden sm:flex flex-col">
								<h1 className="text-lg font-bold text-gray-900 dark:text-white">
									TKR
								</h1>
								<p className="text-xs text-gray-600 dark:text-gray-400">
									SMKN 8 Jember
								</p>
							</div>
						</a>

						{/* Desktop Navigation */}
						<div className="hidden lg:flex items-center gap-6">
							{navLinks.map((link) => (
								<a
									key={link.name}
									href={link.href}
									className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
								>
									{link.name}
								</a>
							))}
							<ThemeToggle />
						</div>

						{/* Mobile Menu Button */}
						<div className="lg:hidden flex items-center gap-3 z-50">
							<ThemeToggle />
							<button
								onClick={() => setOpen(!open)}
								aria-expanded={open}
								aria-label="Toggle navigation menu"
								className="cursor-pointer p-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200"
							>
								{open ? (
									<X className="h-6 w-6 transition-transform duration-300" />
								) : (
									<Menu className="h-6 w-6 transition-transform duration-300" />
								)}
							</button>
						</div>
					</div>
				</div>

				{/* Mobile Side Navigation */}
				<aside
					className={`fixed top-0 right-0 min-h-screen w-80 max-w-[85vw] bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 shadow-2xl z-40 lg:hidden transform transition-all duration-300 ease-in-out pt-16 ${open ? "translate-x-0" : "translate-x-full"
						}`}
				>


					<div className="p-6 space-y-2">
						{navLinks.map((link, index) => (
							<a
								key={link.name}
								href={link.href}
								className="group flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white dark:hover:bg-gray-700/50 rounded-xl transition-all duration-200 hover:shadow-md"
								onClick={() => setOpen(false)}
								style={{
									animationDelay: `${index * 50}ms`,
									animation: open ? 'slideIn 0.3s ease-out forwards' : 'none'
								}}
							>
								<div className="w-2 h-2 bg-blue-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
								<span className="font-medium">{link.name}</span>
							</a>
						))}


					</div>

					<div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-gray-100 to-transparent dark:from-gray-800 dark:to-transparent">
						<div className="text-center text-sm text-gray-500 dark:text-gray-400">
							<p>SMKN 8 Jember</p>
							<p className="text-xs mt-1">Teknik Kendaraan Ringan</p>
						</div>
					</div>
				</aside>
			</nav>

			<style>{navAnimation}</style>
		</>
	);
}