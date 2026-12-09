import { Avatar, AvatarFallback } from "@/components/kit/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/kit/hover-card";

export function HoverCardDemo() {
  return (
    <div className="max-w-72 text-center text-sm">
      The release was reviewed by{" "}
      <HoverCard>
        <HoverCardTrigger href="#kofi">@kofi</HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>KM</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1 text-left">
              <span className="font-medium">Kofi Mensah</span>
              <span className="text-muted-foreground">
                Design engineer on the platform team. Joined in March 2024.
              </span>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      before it shipped.
    </div>
  );
}
