import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface PendingLink {
  href: string;
  target: string;
  isMailto: boolean;
  displayHost: string;
}

const ExternalLinkGuard = () => {
  const [pending, setPending] = useState<PendingLink | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (dialogRef.current?.contains(anchor)) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      const isMailto = url.protocol === "mailto:";
      const isExternalHttp =
        (url.protocol === "http:" || url.protocol === "https:") &&
        url.origin !== window.location.origin;

      if (!isMailto && !isExternalHttp) return;

      event.preventDefault();
      setPending({
        href: url.href,
        target: anchor.target,
        isMailto,
        displayHost: isMailto ? url.pathname : url.hostname,
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pending && !dialog.open) {
      dialog.showModal();
    } else if (!pending && dialog.open) {
      dialog.close();
    }
  }, [pending]);

  const handleCancel = () => {
    setPending(null);
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        handleCancel();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleCancel();
        }
      }}
      aria-labelledby="external-link-title"
      aria-describedby="external-link-desc"
      className="fixed inset-0 m-auto w-[min(92vw,420px)] max-w-none rounded-2xl border border-foreground/15 bg-background/95 p-0 text-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs"
    >
      {pending ? (
        <div className="space-y-4 p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.05] text-foreground">
              <ExternalLink className="size-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <h2
                id="external-link-title"
                className="text-base font-medium tracking-tight text-foreground"
              >
                {pending.isMailto ? "Open email app?" : "Leaving this site?"}
              </h2>
              <p
                id="external-link-desc"
                className="text-sm text-muted-foreground"
              >
                This link will take you to{" "}
                <span className="font-medium text-foreground">
                  {pending.displayHost}
                </span>
                .
              </p>
            </div>
          </div>

          <p className="break-all rounded-xl border border-foreground/10 bg-foreground/[0.04] px-3 py-2 text-xs text-muted-foreground">
            {pending.isMailto
              ? pending.href.replace(/^mailto:/, "")
              : pending.href}
          </p>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={handleCancel}
              className="btn-glass min-h-11 cursor-pointer px-4 py-2 text-sm sm:min-h-0"
            >
              Cancel
            </button>
            <a
              href={pending.href}
              target={
                !pending.isMailto && pending.target === "_blank"
                  ? "_blank"
                  : undefined
              }
              rel={
                !pending.isMailto && pending.target === "_blank"
                  ? "noopener noreferrer"
                  : undefined
              }
              onClick={() => {
                window.setTimeout(() => setPending(null), 0);
              }}
              className="btn-primary min-h-11 cursor-pointer px-4 py-2 text-sm sm:min-h-0"
            >
              Proceed
            </a>
          </div>
        </div>
      ) : null}
    </dialog>
  );
};

export default ExternalLinkGuard;
