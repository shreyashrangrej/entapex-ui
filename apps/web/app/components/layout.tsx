import { ComponentsNav } from "@/components/components-nav";

export default function ComponentsLayout({ children }: LayoutProps<"/components">) {
  return (
    <div className="site-width flex flex-1 gap-12 py-10 lg:py-14">
      <ComponentsNav />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
