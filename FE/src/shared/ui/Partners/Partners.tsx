import { logos } from "./data";

export default function Partners() {
  const allLogos = [...logos, ...logos];
  return (
    <section className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-8 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative">
          <div
            className="flex items-center gap-10 animate-partners-scroll will-change-transform"
            style={{ animationDuration: '40s' }}
          >
            {allLogos.map((src, i) => (
              <div key={i} className="flex items-center justify-center h-16 w-32 md:h-20 md:w-40 dark:bg-gray-800/90 dark:backdrop-blur-sm p-3 rounded-xl dark:border dark:border-gray-600/50 dark:shadow-md hover:shadow-lg transition-all duration-300 group">
                <img
                  src={src}
                  alt="Partner logo"
                  className="max-h-10 max-w-full object-contain grayscale opacity-70 dark:opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 dark:brightness-125 dark:contrast-110"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}