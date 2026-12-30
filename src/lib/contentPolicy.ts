import reviewedRoutes from "@/data/reviewedToolRoutes.json";
import { getToolSeo } from "@/lib/toolSeo";

/** Actual date of this content review, not the build date. */
export const CONTENT_REVIEW_DATE = "2026-12-25";
/** Tools remain usable even when their guide isn't ready for search or ads. */
export const isIndexableTool = (route: string): boolean => !!getToolSeo(route) && reviewedRoutes.includes(route.replace(/\/+$/, "") || "/");
