import { Waveform } from "@phosphor-icons/react";

interface LogoProps {
  compact?: boolean;
}

const Logo = ({ compact = false }: LogoProps) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-obsidian">
        <Waveform size={25} weight="bold" />
      </div>

      {!compact && (
        <div>
          <h1 className="text-lg font-bold leading-tight text-text-primary">
            Obsidion
          </h1>
          <p className="text-xs tracking-wider text-text-secondary">MUSIC</p>
        </div>
      )}
    </div>
  );
};

export default Logo;
