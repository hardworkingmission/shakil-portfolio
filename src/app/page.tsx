import { Hero, HomeSections } from "@/components/sections/home";
import { metadata as pageMetadata, siteName } from "@/config/site";
import { profile } from "@/content/profile";

export const metadata = {
  ...pageMetadata(siteName, profile.summary, "/"),
  title: { absolute: siteName },
};

export default function Home() {
  return (
    <>
      <Hero />
      <HomeSections />
    </>
  );
}
