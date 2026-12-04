import type { Viewport } from "next";
import { Hero } from "@/components/home/Hero";
import { Showcase } from "@/components/home/Showcase";
import { Wallets } from "@/components/home/Wallets";
import { Faq } from "@/components/home/Faq";
import { breakData } from "@/breakdata";
import { FAQ_ITEMS } from "@/data/faq";
import { checkFaq } from "@/data/checkContent";

checkFaq(FAQ_ITEMS);

/** The page opens on the hero's dark ground, so the browser's bar starts dark
 *  to run on into it (Ink Deep, --ink-deep). The nav turns it white once the bar
 *  itself turns white. */
export const viewport: Viewport = {
  themeColor: "#06182B",
};

export default async function Home() {
  const { walletGroups, faq } = await breakData();

  return (
    <>
      <Hero />
      <Showcase />
      <Wallets groups={walletGroups} />
      <Faq items={faq} />
    </>
  );
}
