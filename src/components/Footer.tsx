export function Footer() {
  return (
    <footer className="border-t border-[#E4E6EA] bg-[#F7F8FA]/82 dark:border-[#252D38] dark:bg-[#0E131A]/85">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
        <p className="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight text-[#14171A] dark:text-[#F0F3F7]">
          ALI SHAIKH <span className="font-normal text-[#646464] dark:text-[#A0AAB6]">© 2026</span>
        </p>
        <p className="text-xs text-[#646464] dark:text-[#A0AAB6]">
          Built with curiosity, engineering and intelligent systems.
        </p>
      </div>
    </footer>
  );
}
