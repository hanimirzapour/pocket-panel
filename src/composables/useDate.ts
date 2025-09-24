import { computed } from "vue";
import { useUiStore } from "@/stores/ui";

export function useDate() {
  const ui = useUiStore();

  const today = computed(() => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    };

    if (ui.lang === "fa") {
      (options as any).calendar = "persian";
    }

    return now.toLocaleDateString(
      ui.lang === "fa" ? "fa-IR" : "en-US",
      options
    );
  });

  return { today };
}
