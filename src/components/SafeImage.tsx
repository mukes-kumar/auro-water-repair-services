import {Droplets} from 'lucide-react';
import {useState} from 'react';

export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  width = 1200,
  height = 900,
}: {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#def2f7] p-6 text-center text-[#3f586e] dark:bg-[#0d2740] dark:text-[#84a4bc] ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Droplets className="mb-2 h-8 w-8 text-[#0891b2] opacity-70 dark:text-[#22d3ee]" aria-hidden="true" />
        <span className="max-w-xs text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
