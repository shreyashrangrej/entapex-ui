export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="site-width flex flex-wrap justify-between gap-2 py-8 text-muted-foreground text-sm">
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
