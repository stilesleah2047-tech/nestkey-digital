/** Simple 24×24 stroke icons. Decorative only (aria-hidden). */

const paths: Record<string, string[]> = {
  window: ['M3 5h18v14H3z', 'M3 9h18', 'M7 7h.01M10 7h.01'],
  connect: ['M4 4h6v6H4zM14 14h6v6h-6z', 'M10 7h7v7M7 10v7h7'],
  chart: ['M4 4v16h16', 'M8 16v-5M13 16V8M18 16V5'],
  layers: ['m12 3 10 5-10 5L2 8z', 'm2 12 10 5 10-5M2 16l10 5 10-5'],
  mail: ['M3 5h18v14H3z', 'm3 6 9 7 9-7'],
  phone: [
    'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  ],
  message: ['M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'],
  check: ['m5 12 5 5L20 7'],
  arrow: ['M7 17 17 7', 'M8 7h9v9'],
};

export type IconKey = keyof typeof paths;

export default function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {(paths[name] || paths.layers).map((d, i) => (
        <path d={d} key={i} />
      ))}
    </svg>
  );
}
