import { Avatar, AvatarFallback, AvatarImage } from "@/components/kit/avatar";

// An inline image, so the demo needs no network: soft blobs in the brand colour.
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#efedfe"/><circle cx="40" cy="32" r="14" fill="#5b4cf0"/><ellipse cx="40" cy="78" rx="28" ry="22" fill="#8f85ff"/></svg>',
)}`;

const team = [
  { name: "Inès Moreau", initials: "IM", src: portrait },
  { name: "Kofi Mensah", initials: "KM" },
  { name: "Sana Lee", initials: "SL" },
  { name: "Mateo Ruiz", initials: "MR" },
];

export function AvatarDemo() {
  return (
    <div className="flex items-center gap-6">
      <div className="-space-x-3 flex">
        {team.map((person) => (
          <Avatar key={person.name}>
            {person.src && <AvatarImage src={person.src} alt={person.name} />}
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
      </div>
      <span className="text-muted-foreground text-sm">+12 more</span>
    </div>
  );
}
