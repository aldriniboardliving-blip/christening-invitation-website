import { cn } from "@/lib/utils";

interface BotanicalProps {
  className?: string;
  mirrored?: boolean;
}

/**
 * A slender, luminous branch with teardrop leaves and a small star at its
 * tip. It replaces the old botanical sprig with a lighter, water-touched line.
 */
export function Sprig({ className, mirrored = false }: BotanicalProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 300"
      fill="none"
      className={cn(mirrored && "-scale-x-100", className)}
    >
      <path
        d="M102 292C108 242 92 204 102 158C110 118 94 78 108 30"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity=".62"
      />
      <g
        fill="currentColor"
        fillOpacity=".1"
        stroke="currentColor"
        strokeOpacity=".5"
        strokeWidth=".9"
        strokeLinejoin="round"
      >
        <path d="M102 262C82 258 66 244 64 222C84 226 99 240 102 262Z" />
        <path d="M100 218C81 213 68 198 67 177C86 182 98 196 100 218Z" />
        <path d="M103 176C85 170 74 155 75 135C93 141 102 155 103 176Z" />
        <path d="M105 134C90 127 82 113 84 95C99 101 106 115 105 134Z" />
        <path d="M107 92C95 85 89 72 92 57C104 63 109 77 107 92Z" />
        <path d="M102 240C124 237 140 223 144 201C122 204 106 219 102 240Z" />
        <path d="M101 197C121 193 135 179 138 159C119 163 105 177 101 197Z" />
        <path d="M104 156C122 151 133 138 136 119C119 124 107 137 104 156Z" />
        <path d="M106 115C121 109 129 97 131 80C116 85 108 97 106 115Z" />
        <path d="M108 74C120 68 126 57 127 44C115 49 109 60 108 74Z" />
      </g>
      {/* Four-point luminous star at the tip */}
      <path
        d="M110 12C110.5 19.4 113.6 22.5 121 23C113.6 23.5 110.5 26.6 110 34C109.5 26.6 106.4 23.5 99 23C106.4 22.5 109.5 19.4 110 12Z"
        fill="currentColor"
        fillOpacity=".5"
      />
      <circle cx="121" cy="12" r="1.4" fill="currentColor" fillOpacity=".35" />
      <circle cx="96" cy="36" r="1" fill="currentColor" fillOpacity=".3" />
    </svg>
  );
}

/** An L-shaped luminous corner flourish for frames and the invitation cover. */
export function CornerFlourish({ className }: BotanicalProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 170 170"
      fill="none"
      className={className}
    >
      <path
        d="M4 166V48C4 24 23 4 48 4H166"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity=".55"
      />
      <path
        d="M20 166V56C20 36 36 20 56 20H166"
        stroke="currentColor"
        strokeWidth=".6"
        strokeOpacity=".25"
      />
      <path
        d="M40 140C40 98 62 64 104 50"
        stroke="currentColor"
        strokeWidth=".7"
        strokeOpacity=".3"
        strokeLinecap="round"
      />
      <g
        fill="currentColor"
        fillOpacity=".1"
        stroke="currentColor"
        strokeOpacity=".45"
        strokeWidth=".9"
        strokeLinejoin="round"
      >
        <path d="M40 104C26 100 18 88 18 75C32 80 39 90 40 104Z" />
        <path d="M58 66C52 53 54 39 63 29C71 41 70 54 58 66Z" />
        <path d="M97 42C100 28 110 20 123 19C120 33 110 41 97 42Z" />
        <path d="M40 140C33 131 32 120 37 110C45 118 47 129 40 140Z" />
      </g>
      <path
        d="M117 26C117.4 32.2 120 34.8 126.2 35.2C120 35.6 117.4 38.2 117 44.4C116.6 38.2 114 35.6 107.8 35.2C114 34.8 116.6 32.2 117 26Z"
        fill="currentColor"
        fillOpacity=".45"
      />
      <circle cx="126" cy="22" r="1.5" fill="currentColor" fillOpacity=".4" />
    </svg>
  );
}

/** A symmetrical laurel that frames monograms and section marks. */
export function Laurel({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 80"
      fill="none"
      className={className}
    >
      <g
        fill="currentColor"
        fillOpacity=".12"
        stroke="currentColor"
        strokeOpacity=".55"
        strokeWidth="1"
        strokeLinejoin="round"
      >
        <path d="M60 74C42 68 27 55 24 36C37 37 49 46 55 58" />
        <path d="M55 58C41 55 31 45 28 32C40 34 49 42 53 52" />
        <path d="M52 51C40 47 33 38 32 27C42 30 49 37 51 46" />
        <path d="M60 74C78 68 93 55 96 36C83 37 71 46 65 58" />
        <path d="M65 58C79 55 89 45 92 32C80 34 71 42 67 52" />
        <path d="M68 51C80 47 87 38 88 27C78 30 71 37 69 46" />
      </g>
    </svg>
  );
}
