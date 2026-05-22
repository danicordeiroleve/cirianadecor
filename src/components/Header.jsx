export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-logo">
          <ButterflyIcon />
          <span className="header-brand">Ciriana Decor</span>
        </div>
      </div>
    </header>
  );
}

function ButterflyIcon() {
  return (
    <svg
      width="36"
      height="28"
      viewBox="0 0 40 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Asa superior esquerda */}
      <path
        d="M20 14 C17 7, 7 4, 3 10 C0 16, 9 22, 20 18 Z"
        fill="#FFFFFF"
        opacity="0.95"
      />
      {/* Asa inferior esquerda */}
      <path
        d="M20 17 C14 19, 4 21, 4 25 C4 29, 13 28, 20 22 Z"
        fill="#FFFFFF"
        opacity="0.75"
      />
      {/* Asa superior direita */}
      <path
        d="M20 14 C23 7, 33 4, 37 10 C40 16, 31 22, 20 18 Z"
        fill="#FFFFFF"
        opacity="0.95"
      />
      {/* Asa inferior direita */}
      <path
        d="M20 17 C26 19, 36 21, 36 25 C36 29, 27 28, 20 22 Z"
        fill="#FFFFFF"
        opacity="0.75"
      />
      {/* Corpo */}
      <ellipse cx="20" cy="17" rx="1.5" ry="7" fill="#003F7F" />
      {/* Antenas */}
      <path
        d="M19.5 10 Q16 5 13 2"
        stroke="#FFFFFF"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M20.5 10 Q24 5 27 2"
        stroke="#FFFFFF"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="13" cy="2" r="1.3" fill="#FFFFFF" />
      <circle cx="27" cy="2" r="1.3" fill="#FFFFFF" />
    </svg>
  );
}
