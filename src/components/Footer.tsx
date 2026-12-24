const Footer = () => {
  return (
    <div className="mx-auto w-full max-w-[820px] px-5 pb-12 sm:pb-14">
      <footer className="flex flex-col items-center gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          <span className="text-[13px] text-muted-foreground">
            Designed & Developed by
          </span>
          <span className="text-[13px] font-medium tracking-tight text-foreground">
            Anish Rajbanshi
          </span>
        </p>
      </footer>
    </div>
  );
};

export default Footer;
