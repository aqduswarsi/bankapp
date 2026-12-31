import { brandName, brandFirst, brandLast } from '../brand';
import logoImg from '../assets/logo.png';

// Shared Logo component — uses actual logo.png from assets
export default function Logo({ size = 'md' }) {
  const imgSize = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-sm' : 'text-base sm:text-lg';

  return (
    <div className="flex items-center gap-2.5">
      {/* Actual logo image */}
      <img
        src={logoImg}
        alt={`${brandName} Logo`}
        className={`${imgSize} rounded-xl object-contain flex-shrink-0`}
      />
      <div>
        <p className={`font-display font-extrabold text-white ${textSize} leading-none`}>
          {brandFirst} <span className="gradient-text">{brandLast}</span>
        </p>
        <p className="text-[8px] font-bold tracking-[2px] text-slate-500 mt-0.5">
          DIGITAL BANKING
        </p>
      </div>
    </div>
  );
}
