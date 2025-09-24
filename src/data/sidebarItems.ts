import AvatarIcon from "@/components/icons/AvatarIcon.vue";
import HomeIcon from "@/components/icons/HomeIcon.vue";
import PocketIcon from "@/components/icons/PocketIcon.vue";
import { markRaw } from "vue";

export const sidebarItems = [
  { icon: markRaw(HomeIcon), label: "Home", path: "/" },
  { icon: markRaw(PocketIcon), label: "Pockets", path: "/pocket/admin" },
  { icon: markRaw(AvatarIcon), label: "Profile", path: "/profile" },
];
