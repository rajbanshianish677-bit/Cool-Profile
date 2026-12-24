import ContactSection from "@/components/ContactSection";
import { FadeIn } from "@/components/helpers/FadeIn";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router";

const Contact = () => {
  const navigate = useNavigate();

  return (
    <main className="mx-auto flex w-full max-w-[820px] flex-col space-y-8 px-5 pb-16 pt-28">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/")}
          className="nav-link -ml-3 flex w-fit cursor-pointer items-center gap-2"
        >
          <ChevronLeft size={16} strokeWidth={2.25} /> Back to Home
        </button>
      </FadeIn>

      <FadeIn delay={0.1}>
        <ContactSection />
      </FadeIn>
    </main>
  );
};

export default Contact;
