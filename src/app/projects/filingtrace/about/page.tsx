import type { Metadata } from "next";
import { FilingTraceAbout } from "../about-content";
import { AboutNavigation } from "./navigation";

export const metadata: Metadata = {
  title: "About FilingTrace",
  description: "FilingTrace's extraction design, benchmark, write-up, and interview presentation.",
};

export default function FilingTraceAboutPage() {
  return (
    <>
      <AboutNavigation current="Overview" />
      <FilingTraceAbout />
    </>
  );
}
