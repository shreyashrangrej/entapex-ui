export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-2 px-4 py-8 text-muted-foreground text-sm sm:px-6">
        <span>EntApex UI</span>
        <span>
          Built on{" "}
          <a
            href="https://ui-sdk.dev"
            className="text-foreground underline-offset-4 hover:underline"
          >
            ui-sdk
          </a>{" "}
          and Next.js.
        </span>
      </div>
    </footer>
  );
}
