import { useEffect } from "react";

const SITE = "Paul Sale Eloundou";
const DEFAULT_TITLE = `${SITE} | Computer engineer and software developer`;

/** Sets the browser tab title for the current page. Omit it for the home page. */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : DEFAULT_TITLE;
  }, [title]);
}
