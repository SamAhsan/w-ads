// src/components/WaveDivider.jsx
export default function WaveDivider({ position = "bottom", variant = "light" }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`wave wave--${position} wave--${variant}`}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,69.3C672,75,768,85,864,106.7C960,128,1056,160,1152,170.7C1248,181,1344,171,1392,165.3L1440,160L1440,0L0,0Z"
      />
    </svg>
  );
}

