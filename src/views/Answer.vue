<template>
  <div class="mx-auto bg-base-100 shadow rounded-xl p-6 space-y-6">
    <button class="btn btn-link" @click="goBack">
      <ReturnIcon
        class="cursor-pointer w-4 h-4"
        :class="{ '-scale-x-100': !uiStore.isRtl }"
      />
      {{ $t("Return") }}
    </button>

    <PocketCard :pocket="selectedPocket" />

    <form @submit.prevent="onSubmit" class="flex flex-col py-4">
      <Textarea
        id="answer"
        v-model="answer"
        label="Reply"
        placeholder="Enter your answer"
        :error="errorMessage"
      />
      <!-- <label class="label mb-2" for="answer">Reply</label>
      <textarea
        id="answer"
        v-model="answer"
        class="textarea textarea-bordered h-32 w-full"
        :class="{ 'border-error': errorMessage }"
        placeholder="Enter your answer"
      />
      <p v-if="errorMessage" class="text-sm text-red-500 mt-1">{{ errorMessage }}</p> -->

      <div class="text-end mt-4">
        <button class="btn btn-primary px-10">
          {{ $t("Submit") }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { usePocketStore } from "@/stores/pockets";
import { useUiStore } from "@/stores/ui";
import ReturnIcon from "@/components/icons/ReturnIcon.vue";
import PocketCard from "@/components/pocket/PocketCard.vue";
import { storeToRefs } from "pinia";
import Textarea from "@/components/ui/input/textarea.vue";
import { useField, useForm } from "vee-validate";
import * as yup from "yup";
import { useI18n } from "vue-i18n";
import { useToastStore } from "@/stores/toast";

const { t } = useI18n();
const router = useRouter();
const uiStore = useUiStore();

const pocketStore = usePocketStore();
const { selectedPocket } = storeToRefs(pocketStore);

const toastStore = useToastStore();

const error = ref("");

onMounted(() => {
  pocketStore.loadPocket();
});

const goBack = () => {
  router.back();
};

const schema = yup.object({
  answer: yup
    .string()
    .required(t("required"))
    .min(20, t("minChar", { count: 20 }))
    .max(100, t("maxChar", { count: 100 })),
});
const { handleSubmit } = useForm({ validationSchema: schema });
const { value: answer, errorMessage } = useField<string>("answer");

const onSubmit = handleSubmit(() => {
  toastStore.show(t("reply sent successfully"), "success");
});
</script>
