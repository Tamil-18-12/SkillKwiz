"use client";

import { useRef, useState } from "react";
import { Play, AlertCircle } from "lucide-react";

interface AboutVideoPlayerProps {
  src: string;
  title?: string;
}

export default function AboutVideoPlayer({
  src,
  title = "About SkillKwiz",
}: AboutVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handlePlayClick = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-[#f1f6fd] p-10 text-center border border-blue-100">
        <AlertCircle className="h-10 w-10 text-[#00418d] mb-3" />
        <p className="text-base font-semibold text-[#042578] mb-1">
          Unable to play video
        </p>
        <p className="text-sm text-gray-600 mb-4">
          Your browser could not decode this video file directly.
        </p>
        <a
          href={src}
          download
          className="rounded-full bg-[#00418d] px-5 py-2 text-sm font-semibold text-white hover:bg-[#042578] transition-colors"
        >
          Download Video
        </a>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#042578] shadow-xl group aspect-video">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        controls={isPlaying}
        preload="metadata"
        playsInline
        aria-label={title}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
      >
        <source src={`${src}#t=1.0`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlayClick}
          aria-label={`Play ${title} video`}
          className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f6c648]"
        >
          <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#00418d]/90 text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
            <Play className="h-8 w-8 sm:h-9 sm:w-9 ml-1 fill-white" />
          </span>
        </button>
      )}
    </div>
  );
}
