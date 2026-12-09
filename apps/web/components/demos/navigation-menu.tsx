import { buttonStyles } from "@/components/kit/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/kit/navigation-menu";

const product = [
  { title: "Analytics", href: "#analytics", hint: "Funnels and retention, live." },
  { title: "Automations", href: "#automations", hint: "Run workflows on any event." },
  { title: "Integrations", href: "#integrations", hint: "Slack, Linear, GitHub and more." },
  { title: "Security", href: "#security", hint: "SSO, audit logs and roles." },
];

const docs = [
  {
    title: "Getting started",
    href: "#getting-started",
    hint: "Install and send your first event.",
  },
  { title: "API reference", href: "#api", hint: "Every endpoint, with examples." },
  { title: "Changelog", href: "#changelog", hint: "What shipped this week." },
];

function Links({ links }: { links: typeof product }) {
  return links.map((link) => (
    <li key={link.title}>
      <NavigationMenuLink href={link.href}>
        <span className="font-medium">{link.title}</span>
        <span className="text-muted-foreground text-xs">{link.hint}</span>
      </NavigationMenuLink>
    </li>
  ));
}

export function NavigationMenuDemo() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem value="product">
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[min(28rem,calc(100vw_-_4rem))] gap-1 sm:grid-cols-2">
              <Links links={product} />
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="docs">
          <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[min(17rem,calc(100vw_-_4rem))] gap-1">
              <Links links={docs} />
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#pricing" className={buttonStyles({ variant: "ghost" })}>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
