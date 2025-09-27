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

    return now.toLocaleDateString(ui.lang === "fa" ? "fa-IR" : "en-US", options);
  });

  const formatDate = (dateStr: string, showWeekDay = false): string => {
    const date = new Date(`${dateStr} ${ui.lang === "fa" ? "" : "Z"}`);
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Tehran",
      weekday: showWeekDay ? "short" : undefined,
    };

    return date.toLocaleString(ui.lang === "fa" ? "fa-IR" : "en-US", options)
  };

  return { today, formatDate };
}
