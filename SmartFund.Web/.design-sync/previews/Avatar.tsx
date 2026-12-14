import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function Initials() {
  return (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarFallback className="bg-primary text-primary-foreground font-medium">
          CE
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback className="bg-success text-white font-medium">
          TB
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback className="bg-warning/20 text-warning font-medium">
          NO
        </AvatarFallback>
      </Avatar>
    </div>
  );
}

export function InvestorList() {
  const investors = [
    { initials: 'CE', name: 'Chiamaka Eze', role: 'Lead investor' },
    { initials: 'TB', name: 'Tunde Bakare', role: 'Co-investor' },
    { initials: 'AN', name: 'Adaeze Nwosu', role: 'Co-investor' },
  ];

  return (
    <div className="w-80 space-y-3 rounded-lg border p-4">
      {investors.map((investor) => (
        <div key={investor.initials} className="flex items-center gap-3">
          <Avatar className="size-10">
            <AvatarFallback className="bg-primary text-primary-foreground font-medium">
              {investor.initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{investor.name}</p>
            <p className="text-muted-foreground text-xs">{investor.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Sizes() {
  return (
    <div className="flex items-end gap-3">
      <Avatar className="size-7">
        <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">
          CE
        </AvatarFallback>
      </Avatar>
      <Avatar className="size-8">
        <AvatarFallback className="bg-primary text-primary-foreground font-medium">
          TB
        </AvatarFallback>
      </Avatar>
      <Avatar className="size-10">
        <AvatarFallback className="bg-primary text-primary-foreground text-base font-medium">
          NO
        </AvatarFallback>
      </Avatar>
    </div>
  );
}
