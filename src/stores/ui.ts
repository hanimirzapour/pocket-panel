// stores/ui.ts
import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";

export const useUiStore = defineStore("ui", () => {
  const { locale } = useI18n();

  const lang = ref(localStorage.getItem("lang") || "fa");

  const isRtl = computed(() => lang.value === "fa");
  document.documentElement.lang = isRtl.value ? "fa" : "en";

  const setLang = (language: string) => {
    lang.value = language;
    localStorage.setItem("lang", language);
    document.documentElement.dir = isRtl.value ? "rtl" : "ltr";
    document.documentElement.lang = isRtl.value ? "fa" : "en";
    locale.value = language;
  };

  return { lang, isRtl, setLang };
});
