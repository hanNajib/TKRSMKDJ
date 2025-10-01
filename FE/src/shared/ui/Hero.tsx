import heroImage from '../../assets/hero2.png';
import { Award, Users, Bolt, HardHat, Wrench } from 'lucide-react';

export default function Hero() {
	const animation = `
				@keyframes float {
					0%, 100% { transform: translateY(0px); }
					50% { transform: translateY(-10px); }
				}
				@keyframes spin-slow {
					from { transform: rotate(0deg); }
					to { transform: rotate(360deg); }y
				}
				@keyframes spin-reverse-slow {
					from { transform: rotate(360deg); }
					to { transform: rotate(0deg); }
				}
				.animate-float {
					animation: float 3s ease-in-out infinite;
				}
				.animate-spin-slow {
					animation: spin-slow 20s linear infinite;
				}
				.animate-spin-reverse-slow {
					animation: spin-reverse-slow 25s linear infinite;
				}
			`;
	return (
		<section className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 overflow-hidden min-h-screen py-16 px-4 lg:py-0 flex items-center transition-colors duration-300">

			<div className="absolute inset-0 bg-grid-slate-100 dark:bg-grid-gray-700 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:[mask-image:linear-gradient(0deg,black,rgba(0,0,0,0.6))] -z-10"></div>
			
			<div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-12 px-4 sm:px-6 lg:px-8">
				<div className="flex flex-col flex-1 gap-4 sm:gap-6 lg:max-w-2xl w-full order-2 lg:order-1">
					

					{/* Headline */}
					<div className="space-y-2 sm:space-y-3">
						<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-[1.1] tracking-tight">
							<span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
								Teknik Kendaraan Ringan
							</span>
							<br />
							<span className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 dark:from-blue-400 dark:via-blue-500 dark:to-indigo-500 bg-clip-text text-transparent">
								Unggul & Modern
							</span>
						</h1>
						
						<div className="flex items-center gap-3 sm:gap-4">
							<div className="h-0.5 sm:h-1 w-8 sm:w-12 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 rounded-full"></div>
							<div className="h-0.5 w-6 sm:w-8 bg-gradient-to-r from-blue-400 to-indigo-400 dark:from-blue-300 dark:to-indigo-300 rounded-full"></div>
						</div>
					</div>

					<p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed font-medium max-w-lg">
						Temukan berita, informasi, dan inspirasi terbaru tentang prestasi serta kegiatan kami di sini.
					</p>

					<div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2 sm:pt-4">
						<a className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 dark:from-blue-500 dark:to-indigo-500 dark:hover:from-blue-600 dark:hover:to-indigo-600 text-white font-bold rounded-xl sm:rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group text-sm sm:text-base" href="#berita">
							<Award className="mr-2 w-4 h-4" />
							<span>Lihat Berita</span>
						</a>
						<a className="inline-flex items-center justify-center bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-xl sm:rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-600 transition-all duration-300 group text-sm sm:text-base" href="#tentang">
							<Users className="mr-2 w-4 h-4" />
							<span>Tentang TKR</span>
						</a>
					</div>
				</div>

				<div className="relative w-full lg:w-1/2 flex items-center justify-center order-1 lg:order-2">
					<div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg group">
						<img 
							src={heroImage}
							alt="TKR - Teknik Kendaraan Ringan"
							className="w-full cursor-pointer h-auto object-cover rounded-xl sm:rounded-2xl drop-shadow-[0_15px_25px_rgba(0,0,0,0.15)] sm:drop-shadow-[0_25px_35px_rgba(0,0,0,0.25)] transform hover:-translate-y-2 transition-all duration-300"
						/>
						
						<div className="absolute top-3 sm:top-4 lg:top-6 left-3 sm:left-4 lg:left-6 w-8 sm:w-10 lg:w-12 h-8 sm:h-10 lg:h-12 bg-gradient-to-br from-yellow-400 to-orange-500 dark:from-yellow-300 dark:to-orange-400 rounded-lg sm:rounded-xl lg:rounded-2xl shadow-lg flex items-center justify-center animate-float">
							<Bolt className="w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 text-white"  />
						</div>
						
						<div className="absolute bottom-3 sm:bottom-4 lg:bottom-6 right-3 sm:right-4 lg:right-6 w-6 sm:w-8 lg:w-10 h-6 sm:h-8 lg:h-10 bg-gradient-to-br from-green-400 to-emerald-500 dark:from-green-300 dark:to-emerald-400 rounded-full shadow-lg flex items-center justify-center animate-float delay-300">
							<HardHat className="w-3 sm:w-4 lg:w-5 h-3 sm:h-4 lg:h-5 text-white" fill="currentColor" />
						</div>
						
						<div className="absolute top-8 sm:top-12 lg:top-16 right-4 sm:right-6 lg:right-8 w-6 sm:w-7 lg:w-8 h-6 sm:h-7 lg:h-8 bg-gradient-to-br from-purple-400 to-pink-500 dark:from-purple-300 dark:to-pink-400 rounded-md sm:rounded-lg shadow-lg flex items-center justify-center animate-float delay-500">
							<Wrench className="w-3 sm:w-3.5 lg:w-4 h-3 sm:h-3.5 lg:h-4 text-white" fill="currentColor" />
						</div>
					</div>
				</div>
			</div>

			<style>{animation}</style>
		</section>
	);
}