import {
  Play,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Heart,
  SpeakerHigh,
} from "@phosphor-icons/react";

const PlayerBar = () => {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 flex h-[88px] items-center justify-between border-t border-border bg-sidebar px-4 md:px-6">
      {/* Song information */}
      <div className="flex min-w-0 items-center gap-3">
        <div className="h-12 w-12 shrink-0 rounded-md bg-elevated" />

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-text-primary">
            No song playing
          </p>
          <p className="text-xs text-text-muted">
            Choose a song to start listening
          </p>
        </div>

        <button className="ml-2 hidden text-text-secondary hover:text-accent sm:block">
          <Heart size={19} />
        </button>
      </div>

      {/* Player controls */}
      <div className="flex items-center gap-4">
        <button className="hidden text-text-secondary sm:block">
          <Shuffle size={19} />
        </button>

        <button className="text-text-secondary">
          <SkipBack size={21} />
        </button>

        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-obsidian hover:bg-accent-hover">
          <Play size={21} weight="fill" />
        </button>

        <button className="text-text-secondary">
          <SkipForward size={21} />
        </button>

        <button className="hidden text-text-secondary sm:block">
          <Repeat size={19} />
        </button>
      </div>

      {/* Additional controls */}
      <div className="hidden items-center gap-3 md:flex">
        <SpeakerHigh size={20} className="text-text-secondary" />
        <div className="h-1 w-24 rounded-full bg-elevated">
          <div className="h-full w-2/3 rounded-full bg-accent" />
        </div>
      </div>
    </footer>
  );
};

export default PlayerBar;
