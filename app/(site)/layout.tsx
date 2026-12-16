import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TicketBar } from "@/components/ticket-bar";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <TicketBar />
      <SiteHeader />
      <main className="flex-1 pt-[var(--ticket-bar-h,0px)]">{children}</main>
      <SiteFooter />
    </>
  );
}
