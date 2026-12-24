// Captured innerHTML of prerendered slots, taken before hydration starts.
export const capturedSlots: Record<string, string> = {};

export function captureSlots() {
  if (typeof document === "undefined") return;
  document.querySelectorAll<HTMLElement>("[data-slot-html]").forEach((el) => {
    const id = el.dataset.slotHtml;
    if (id) capturedSlots[id] = el.innerHTML;
  });
}
