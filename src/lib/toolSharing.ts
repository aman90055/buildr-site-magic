import { getToolMeta } from "@/lib/toolRegistry";

export function getToolShareData(pathname: string) {
  const tool = getToolMeta(pathname);
  if (!tool) return null;
  return {
    title: `${tool.name} | Docunova`,
    url: `https://docunova.online${tool.slug}`,
  };
}

export function getToolShareLinks(data: { title: string; url: string }) {
  const url = encodeURIComponent(data.url);
  const title = encodeURIComponent(data.title);
  return {
    whatsapp: `https://wa.me/?text=${title}%20${url}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    twitter: `https://x.com/intent/tweet?text=${title}&url=${url}`,
    email: `mailto:?subject=${title}&body=${url}`,
  };
}