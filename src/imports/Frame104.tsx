import svgPaths from "./svg-jsxizlca8o";

function Group() {
  return (
    <div className="relative size-full">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29 28">
        <g id="Group 40443">
          <path d={svgPaths.p16179900} fill="var(--fill-0, #34C759)" id="Vector" />
          <path d={svgPaths.p2cfae200} fill="var(--fill-0, #1E4EEC)" id="Vector_2" />
          <path d={svgPaths.p17d84cf0} fill="var(--fill-0, #34C759)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute h-[49px] left-0 top-0 w-[180px]">
      <div className="absolute flex inset-[18.37%_83.89%_24.49%_0] items-center justify-center">
        <div className="flex-none h-[28px] rotate-[180deg] scale-y-[-100%] w-[29px]">
          <Group />
        </div>
      </div>
      <p className="absolute bg-clip-text bg-gradient-to-r css-ew64yg font-['Poppins:SemiBold',sans-serif] from-[#1e4eec] from-[35.096%] leading-[1.406] left-[32px] not-italic text-[35px] to-[#34c759] top-0" style={{ WebkitTextFillColor: "transparent" }}>
        nlimited
      </p>
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="relative size-full">
      <Frame />
    </div>
  );
}