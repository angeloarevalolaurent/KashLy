import { EnvelopeIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

interface SocialLinksProps {
  linkedinUrl?: string;
  githubUrl?: string;
  email?: string;
  portfolioUrl?: string;
}

export default function SocialLinks({
  linkedinUrl = "https://www.linkedin.com/in/angeloarevalolaurente/",
  githubUrl = "https://github.com/angeloarevalolaurent",
  portfolioUrl = "https://tu-portafolio.com",
}: SocialLinksProps) {
  return (
    <div className="flex items-center gap-3" aria-label="Redes sociales y contacto">
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-slate-600 transition-all hover:border-[#F29D18] hover:bg-[#F29D18]/10 hover:text-[#d9880c]"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.75C8 9.75 8.5 9.25 8.5 8.62C8.5 7.98 8 7.5 7.25 7.5C6.5 7.5 6 7.98 6 8.61C6 9.25 6.48 9.75 7.22 9.75H7.23ZM18 17.34V13.56C18 11.53 16.92 10.59 15.48 10.59C14.32 10.59 13.8 11.23 13.51 11.68V10.67H11.29C11.32 11.15 11.29 17.34 11.29 17.34H13.51V13.62C13.51 13.42 13.53 13.22 13.59 13.08C13.74 12.71 14.09 12.33 14.68 12.33C15.45 12.33 15.77 12.91 15.77 13.77V17.34H18Z" />
        </svg>
      </a>

      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-slate-600 transition-all hover:border-[#47A329] hover:bg-[#47A329]/10 hover:text-[#38881e]"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      </a>


      <a
        href={portfolioUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Portafolio web"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-slate-600 transition-all hover:border-[#47A329] hover:bg-[#47A329]/10 hover:text-[#38881e]"
      >
        <GlobeAltIcon className="h-4 w-4" />
      </a>
    </div>
  );
}