import ContactSection from "@/components/ContactSection";
import { FadeIn } from "@/components/helpers/FadeIn";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router";

const Contact = () => {
  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[820px] flex-col space-y-8 px-5 pb-16 pt-28"
    >
      <FadeIn yOffset={10} duration={0.4}>
        <Link
          to="/"
          className="nav-link -ml-3 flex min-h-11 w-fit items-center gap-2 sm:min-h-0"
        >
          <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" /> Back
          to Home
        </Link>
      </FadeIn>

      <FadeIn delay={0.1}>
        <ContactSection headingAs="h1" />
      </FadeIn>
    </main>
  );
};

export default Contact;
