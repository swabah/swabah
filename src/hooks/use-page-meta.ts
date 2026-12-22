import { useEffect } from "react";

const DEFAULT_TITLE = "Ahmed Swabah — Full Stack AI Engineer";

/** Sets document title and meta description for a route, restoring the default on unmount. */
export const usePageMeta = (title: string, description?: string) => {
	useEffect(() => {
		document.title = title;
		const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
		const prev = meta?.content;
		if (meta && description) meta.content = description;
		return () => {
			document.title = DEFAULT_TITLE;
			if (meta && prev) meta.content = prev;
		};
	}, [title, description]);
};
