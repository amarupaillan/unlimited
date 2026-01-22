import svgPaths from "../imports/svg-jsxizlca8o";

interface LogoProps {
  className?: string;
}

function UnlimitedIcon({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29 28">
        <g id="Group 40443">
          <path d={svgPaths.p16179900} fill="#34C759" id="Vector" />
          <path d={svgPaths.p2cfae200} fill="#1E4EEC" id="Vector_2" />
          <path d={svgPaths.p17d84cf0} fill="#34C759" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <UnlimitedIcon className="size-10 rotate-180 scale-y-[-100%]" />
      <span 
        className="text-2xl font-semibold bg-clip-text bg-gradient-to-r from-[#1E4EEC] from-[35%] to-[#34C759] to-[100%]"
        style={{ WebkitTextFillColor: "transparent" }}
      >
        nlimited
      </span>
    </div>
  );
}

export function LogoWithTagline({ className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <UnlimitedIcon className="size-10 rotate-180 scale-y-[-100%]" />
      <div>
        <div className="flex items-center">
          <span 
            className="text-xl font-semibold bg-clip-text bg-gradient-to-r from-[#1E4EEC] from-[35%] to-[#34C759] to-[100%]"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            nlimited
          </span>
          <span className="text-xl font-semibold text-gray-900 ml-1">Talent</span>
        </div>
        <div className="text-xs text-gray-500">
          Inclusión impulsada por IA
        </div>
      </div>
    </div>
  );
}
