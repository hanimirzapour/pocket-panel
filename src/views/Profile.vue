<template>
  <div class="mx-auto bg-base-100 shadow rounded-xl p-6 space-y-6">
    <UserCard :user="user" />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        v-for="(card, index) in cards"
        :key="index"
        class="card bg-base-200 p-4 rounded-lg"
      >
        <h3 class="font-bold">{{ $t(card.title) }}</h3>
        <p v-if="user">
          {{ card.value === "gender" ? $t(gender[user.gender]) : user[card.value] }}
        </p>
      </div>
    </div>

    <div class="text-end">
      <button class="btn btn-primary">{{ $t("Edit Profile") }}</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { storeToRefs } from "pinia";
import { useUserStore } from "@/stores/user";
import UserCard from "@/components/ui/userCard.vue";
import { useLookupsStore } from "@/stores/lookups";

const userStore = useUserStore();
const { user } = storeToRefs(userStore);

const lookupsStore = useLookupsStore();
const { gender } = storeToRefs(lookupsStore);

const cards = ref([
  {
    title: "Email",
    value: "email",
  },
  {
    title: "Phone",
    value: "phoneNumber",
  },
  {
    title: "National code",
    value: "nationalCode",
  },
  {
    title: "Gender",
    value: "gender",
  },
]);
</script>
