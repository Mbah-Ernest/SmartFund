import { Avatar, AvatarFallback } from 'smartfund-web';

export const InvestorInitials = () => (
  <div className="flex items-center gap-3">
    <Avatar>
      <AvatarFallback className="text-xs font-medium">AO</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarFallback className="text-xs font-medium">TB</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarFallback className="text-xs font-medium">NE</AvatarFallback>
    </Avatar>
  </div>
);

export const Sizes = () => (
  <div className="flex items-center gap-3">
    <Avatar className="size-6 border">
      <AvatarFallback className="text-[10px] font-medium">AO</AvatarFallback>
    </Avatar>
    <Avatar className="border">
      <AvatarFallback className="text-xs font-medium">TB</AvatarFallback>
    </Avatar>
    <Avatar className="size-12 border">
      <AvatarFallback className="text-sm font-medium">NE</AvatarFallback>
    </Avatar>
  </div>
);

export const InvestorStack = () => (
  <div className="flex -space-x-2">
    <Avatar className="ring-background ring-2">
      <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">
        AO
      </AvatarFallback>
    </Avatar>
    <Avatar className="ring-background ring-2">
      <AvatarFallback className="text-xs font-medium">TB</AvatarFallback>
    </Avatar>
    <Avatar className="ring-background ring-2">
      <AvatarFallback className="text-xs font-medium">NE</AvatarFallback>
    </Avatar>
    <Avatar className="ring-background ring-2">
      <AvatarFallback className="text-xs font-medium">+4</AvatarFallback>
    </Avatar>
  </div>
);

export const WithIdentity = () => (
  <div className="flex w-full max-w-sm items-center gap-3">
    <Avatar className="size-10">
      <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">
        AO
      </AvatarFallback>
    </Avatar>
    <div className="flex flex-col leading-tight">
      <span className="text-sm font-medium">Adaeze Okafor</span>
      <span className="text-muted-foreground text-xs">
        Investor · 3 active tranches · ₦45,000,000.00 committed
      </span>
    </div>
  </div>
);
