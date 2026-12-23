import { MagnifyingGlass, Bell } from "@phosphor-icons/react";

const Topbar = () => {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-obsidian/95 px-5 backdrop-blur-sm md:px-8">

      <div className="flex w-full max-w-md items-center gap-3 rounded-full border border-border bg-card px-4 py-2.5">
        <MagnifyingGlass
          size={19}
          className="text-text-secondary"
        />

        <input
          type="text"
          placeholder="Search songs, artists, albums..."
          className="w-full bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted"
        />
      </div>

      <button className="ml-4 rounded-full p-2 text-text-secondary hover:bg-card hover:text-text-primary">
        <Bell size={22} />
      </button>

    </header>
  );
};

export default Topbar;