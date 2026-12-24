import { useTheme } from "next-themes";
import DataRain, { type DataRainPalette } from "@/components/ui/data-rain";

const LIGHT_PALETTE: DataRainPalette = {
  calm: "#0891b2",
  mid: "#7c3aed",
  hot: "#db2777",
};

const DARK_PALETTE: DataRainPalette = {
  calm: "#22e6ff",
  mid: "#8a5cff",
  hot: "#ff3d9a",
};

const compact = typeof window !== "undefined" && window.innerWidth < 768;

const SiteBackground = () => {
  const { resolvedTheme } = useTheme();
  const palette = resolvedTheme === "light" ? LIGHT_PALETTE : DARK_PALETTE;

  return (
    <DataRain palette={palette} count={compact ? 220 : 420} autopilot={false} />
  );
};

export default SiteBackground;
