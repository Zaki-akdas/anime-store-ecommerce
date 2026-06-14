export const LogoSVG = ({ className = "w-10 h-10" }: { className?: string }) => (
  <div className={`${className} relative`}>
    {/* AAPEX logo PNG from webimage folder */}
    <img 
      src="/images/webimage/logo.png" 
      alt="AAPEX AnimeStore" 
      className="w-full h-full object-contain"
      onError={(e) => {
        // Fallback to favicon if main logo fails
        (e.target as HTMLImageElement).src = '/images/webimage/favicon.png';
      }}
    />
  </div>
);

export const FaviconSVG = ({ className = "w-8 h-8" }: { className?: string }) => (
  <div className={`${className} relative`}>
    {/* AAPEX favicon PNG from webimage folder */}
    <img 
      src="/images/webimage/favicon.png" 
      alt="AAPEX" 
      className="w-full h-full object-contain rounded-sm"
    />
  </div>
);

// Default export for easy importing
const Logo = LogoSVG;
export default Logo;
