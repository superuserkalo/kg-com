type IconProps = {
  className?: string;
};

export function GitHubMark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .7C5.7.7.8 5.7.8 12c0 5 3.2 9.3 7.7 10.8.6.1.8-.2.8-.5v-2c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.6 2 3.1 1.4.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.5.1-3 0 0 .9-.3 3.1 1.1.9-.2 1.9-.4 2.9-.4s2 .1 2.9.4c2.1-1.4 3.1-1.1 3.1-1.1.6 1.5.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2.1v3.1c0 .3.2.6.8.5 4.5-1.5 7.7-5.8 7.7-10.8C23.2 5.7 18.3.7 12 .7Z" />
    </svg>
  );
}

export function LinkedInMark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.8 3.3c0 1.1-.8 1.9-2 1.9A1.9 1.9 0 0 1 .9 3.3c0-1.1.8-1.9 2-1.9 1.1 0 1.9.8 1.9 1.9ZM1.1 22.6h3.5V7.1H1.1v15.5ZM7.5 7.1h3.3v2.1h.1c.5-1 1.7-2.4 3.9-2.4 4.1 0 4.9 2.7 4.9 6.2v9.6h-3.5v-8.5c0-2 0-4.6-2.8-4.6s-3.3 2.2-3.3 4.5v8.6H7.5V7.1Z" />
    </svg>
  );
}
