// stores/toasts.ts
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useToastStore = defineStore('toasts', () => {
  const counter = ref(0);
  const list = ref<
    { id: number; message: string; type: 'info' | 'success' | 'warning' | 'error'; timeOut: number; visible: boolean }[]
  >([]);

  function show(message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info', timer = 3000) {
    const totalVisible = list.value.filter((t) => t.visible).length + 1;
    const toast = {
      id: counter.value++,
      message,
      type,
      timeOut: timer * totalVisible,
      visible: true,
    };
    list.value.push(toast);

    setTimeout(() => hide(toast.id), toast.timeOut);
  }

  function hide(id: number) {
    const index = list.value.findIndex((t) => t.id === id);
    if (index !== -1) list.value[index].visible = false;
  }

  return { counter, list, show, hide };
});
