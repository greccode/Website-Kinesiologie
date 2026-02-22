const SectionDivider = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center justify-center gap-4 my-8 ${className}`}>
      {/* Left line */}
      <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-primary/40" />
      
      {/* Decorative leaf/flourish icon */}
      <svg
        viewBox="0 0 40 20"
        className="w-10 h-5 text-primary/60"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left leaf */}
        <path
          d="M20 10 C15 10 8 6 2 10 C8 14 15 10 20 10"
          opacity="0.8"
        />
        {/* Right leaf */}
        <path
          d="M20 10 C25 10 32 6 38 10 C32 14 25 10 20 10"
          opacity="0.8"
        />
        {/* Center dot */}
        <circle cx="20" cy="10" r="2" />
      </svg>
      
      {/* Right line */}
      <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-primary/40" />
    </div>
  );
};

export default SectionDivider;
