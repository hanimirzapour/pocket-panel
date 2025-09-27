<template>
  <div>
    <div class="dropdown hidden lg:block">
      <div
        tabindex="0"
        role="button"
        class="flex items-center gap-2 cursor-pointer"
        @click.stop="toggle"
      >
        <EarthIcon class="w-5 h-5" />
        <ArrowDownIcon
          class="w-3 h-3 transform transition-transform duration-200"
          :class="{ 'rotate-180': isOpen }"
        />
      </div>
      <ul
        tabindex="0"
        class="dropdown-content menu z-1 w-52 rounded-box bg-base-100 p-2 shadow-sm"
      >
        <li v-for="(opt, key) in options" :key="key">
          <span @click="changeLang(key)">
            <component :is="opt.icon" class="w-5 h-5" />
            {{ opt.title }}
          </span>
        </li>
      </ul>
    </div>

    <div class="lg:hidden flex gap-2" @click="changeLang(oppositeLangKey)">
      <EarthIcon class="w-5 h-5" />
      <span>{{ options[oppositeLangKey].title }}</span>
      (<component :is="options[oppositeLangKey].icon" class="w-5 h-5" />)
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import EnglandIcon from "../icons/EnglandIcon.vue";
import IranIcon from "../icons/IranIcon.vue";
import EarthIcon from "../icons/EarthIcon.vue";
import ArrowDownIcon from "../icons/ArrowDownIcon.vue";
import { useUiStore } from "@/stores/ui";
import { storeToRefs } from "pinia";

const uiStore = useUiStore();
const { lang } = storeToRefs(uiStore);

const options = {
  en: { title: "English", icon: EnglandIcon },
  fa: { title: "فارسی", icon: IranIcon },
};

const oppositeLangKey = computed(() => (lang.value === "fa" ? "en" : "fa"));

const isOpen = ref(false);

const toggle = () => {
  isOpen.value = !isOpen.value;
};

const changeLang = (lang: string) => {
  uiStore.setLang(lang);
  isOpen.value = false;
  document.activeElement.blur();
};
</script>
