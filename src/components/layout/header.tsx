import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "@/components/layout/user-nav";
import { BizViewLogo } from "../icons";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:hidden">
      <SidebarTrigger />
      <div className="flex items-center gap-2">
        <BizViewLogo className="w-7 h-7 text-primary" />
        <span className="font-headline text-2xl font-semibold text-primary">BizView</span>
      </div>
      <div className="flex-1" />
      <UserNav />
    </header>
  );
}
