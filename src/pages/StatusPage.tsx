import {
  ArrowLeft,
  FileQuestion,
  FolderGit2,
  Mail,
  RotateCcw,
  ServerCrash,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { Link } from "react-router";

export type StatusCode = 403 | 404 | 500 | 503;

interface StatusConfig {
  label: string;
  title: string;
  description: string;
  icon: typeof FileQuestion;
}

const STATUS_CONFIG: Record<StatusCode, StatusConfig> = {
  403: {
    label: "Forbidden",
    title: "Access denied",
    description:
      "You don’t have permission to view this resource. If you think this is a mistake, feel free to reach out.",
    icon: ShieldAlert,
  },
  404: {
    label: "Not Found",
    title: "Page not found",
    description:
      "The page you’re looking for doesn’t exist, was moved, or the URL might have a typo.",
    icon: FileQuestion,
  },
  500: {
    label: "Server Error",
    title: "Something went wrong",
    description:
      "An unexpected error occurred while rendering this page. Please try again in a moment.",
    icon: ServerCrash,
  },
  503: {
    label: "Service Unavailable",
    title: "Temporarily unavailable",
    description:
      "This site is currently undergoing maintenance or experiencing high load. Please check back shortly.",
    icon: Wrench,
  },
};

interface StatusPageProps {
  status: StatusCode;
  onRetry?: () => void;
}

const StatusPage = ({ status, onRetry }: StatusPageProps) => {
  const { label, title, description, icon: Icon } = STATUS_CONFIG[status];

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
      return;
    }
    window.location.reload();
  };

  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[calc(100dvh-10rem)] w-full max-w-[820px] flex-col items-center justify-center px-5 pb-16 pt-28 text-center"
    >
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-foreground/12 bg-foreground/[0.04] text-foreground/85">
        <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
      </div>

      <p className="font-mono text-xs tabular-nums tracking-[0.14em] text-muted-foreground uppercase">
        {status} · {label}
      </p>

      <h1 className="mt-3 text-[clamp(1.875rem,4vw,2.25rem)] font-medium tracking-tight text-balance text-foreground">
        {title}
      </h1>

      <p className="mt-3 max-w-[44ch] text-base font-light leading-relaxed text-pretty text-muted-foreground">
        {description}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="btn-primary">
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          Back to Home
        </Link>

        {status === 404 && (
          <Link to="/projects" className="btn-glass">
            <FolderGit2 size={16} strokeWidth={2} aria-hidden="true" />
            View Projects
          </Link>
        )}

        {status === 403 && (
          <Link to="/contact" className="btn-glass">
            <Mail size={16} strokeWidth={2} aria-hidden="true" />
            Contact
          </Link>
        )}

        {(status === 500 || status === 503) && (
          <button
            type="button"
            onClick={handleRetry}
            className="btn-glass cursor-pointer"
          >
            <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
            Try Again
          </button>
        )}
      </div>
    </main>
  );
};

export default StatusPage;
