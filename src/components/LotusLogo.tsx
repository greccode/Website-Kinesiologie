const LotusLogo = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 100 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Center petal */}
      <path
        d="M50 5 C50 5 42 25 42 40 C42 55 50 65 50 65 C50 65 58 55 58 40 C58 25 50 5 50 5"
        fill="currentColor"
        opacity="0.9"
      />
      
      {/* Inner left petal */}
      <path
        d="M50 65 C50 65 30 55 25 40 C20 25 28 12 28 12 C28 12 38 25 42 40 C46 55 50 65 50 65"
        fill="currentColor"
        opacity="0.7"
      />
      
      {/* Inner right petal */}
      <path
        d="M50 65 C50 65 70 55 75 40 C80 25 72 12 72 12 C72 12 62 25 58 40 C54 55 50 65 50 65"
        fill="currentColor"
        opacity="0.7"
      />
      
      {/* Outer left petal */}
      <path
        d="M50 65 C50 65 20 58 12 45 C4 32 10 18 10 18 C10 18 22 30 30 43 C38 56 50 65 50 65"
        fill="currentColor"
        opacity="0.5"
      />
      
      {/* Outer right petal */}
      <path
        d="M50 65 C50 65 80 58 88 45 C96 32 90 18 90 18 C90 18 78 30 70 43 C62 56 50 65 50 65"
        fill="currentColor"
        opacity="0.5"
      />
      
      {/* Base curve */}
      <path
        d="M35 68 Q50 75 65 68"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default LotusLogo;
