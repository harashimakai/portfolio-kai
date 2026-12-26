import { useEffect } from "react";

// Constants

const SITE_TITLE = "Kai Harashima";

// Hook

export default function usePageTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} · ${SITE_TITLE}`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
