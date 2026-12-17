import logo from "@/assets/docunova-logo.asset.json";

/** The shared brand artwork, with depth added without a 3D rendering engine. */
export default function ToolBrandLogo() {
  return (
    <span className="tool-brand-logo">
      <img src={logo.url} alt="Docunova" width={30} height={30} decoding="async" />
    </span>
  );
}