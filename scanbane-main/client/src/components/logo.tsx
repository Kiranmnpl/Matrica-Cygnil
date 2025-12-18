import React from 'react';

// The logo is embedded as SVG for reliable display across all components
export function Logo({ className = "h-10 w-auto", withText = false }: { className?: string, withText?: boolean }) {
  return (
    <div className="flex items-center">
      <svg
        className={className}
        viewBox="0 0 800 800"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M399.5 120C246.6 120 120 246.6 120 399.5C120 552.4 246.6 679 399.5 679C552.4 679 679 552.4 679 399.5C679 246.6 552.4 120 399.5 120Z" fill="#2B87D3" stroke="black" strokeWidth="30" />
        <path d="M275 250C315.317 250 348 282.683 348 323C348 363.317 315.317 396 275 396C234.683 396 202 363.317 202 323C202 282.683 234.683 250 275 250Z" fill="white" stroke="black" strokeWidth="15" />
        <path d="M275 280C298.196 280 317 298.804 317 322C317 345.196 298.196 364 275 364C251.804 364 233 345.196 233 322C233 298.804 251.804 280 275 280Z" fill="black" />
        <path d="M354 396L354 449L312 449L312 396L270 396L270 449L228 449L228 396L207 396L207 486L291 486L291 531L333 531L333 486L417 486L417 396L354 396Z" fill="black" />
        <path d="M551.631 249.631L453.631 347.631L418.275 312.275L367.368 363.183L453.631 449.447L602.539 300.539L551.631 249.631Z" fill="white" stroke="black" strokeWidth="15" />
      </svg>

      {withText && (
        <span className="ml-2 text-xl font-bold">Cygnil</span>
      )}
    </div>
  );
}