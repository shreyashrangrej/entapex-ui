import { ComponentsNav } from "@/components/components-nav";

export default function ComponentsLayout({ children }: LayoutProps<"/components">) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 gap-10 px-4 py-10 sm:px-6 lg:py-14">
      <ComponentsNav />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
