<template>
  <div class="cursor-pointer" @click="toggleTheme">
    <component :is="isDark ? SunIcon : MoonIcon" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import SunIcon from "../icons/SunIcon.vue";
import MoonIcon from "../icons/MoonIcon.vue";

const getInitialTheme = () => {
  const stored = localStorage.getItem("theme");
  if (stored === "dark") return true;
  if (stored === "light") return false;

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const isDark = ref(getInitialTheme());

const setTheme = (dark: boolean) => {
  const themeName = dark ? "dark" : "cupcake";
  document.documentElement.setAttribute("data-theme", themeName);
  localStorage.setItem("theme", dark ? "dark" : "light");
};

setTheme(isDark.value);

const toggleTheme = () => {
  isDark.value = !isDark.value;
  setTheme(isDark.value);
};
</script>
