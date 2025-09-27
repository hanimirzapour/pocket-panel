<template>
  <div class="overflow-x-auto rounded-xl border border-base-content/5 shadow bg-base-100">
    <table class="table table-zebra table-pin-rows text-center w-full">
      <thead>
        <tr>
          <th>#</th>
          <th v-for="col in columns" :key="col.key">
            <select
              v-if="col.label === 'Type'"
              class="select select-ghost cursor-pointer"
            >
              <option selected @click="filterItems()">{{ $t(col.label) }}</option>
              <option v-for="(item, key) in state" :key="key" @click="filterItems(key)">
                {{ $t(item) }}
              </option>
            </select>
            <span v-else>{{ $t(col.label) }}</span>
          </th>
          <th>{{ $t("Actions") }}</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(pocket, index) in pockets" :key="pocket.id">
          <td>{{ (currentPage - 1) * perPage + index + 1 }}</td>

          <td v-for="col in columns" :key="col.key">
            <PocketCell
              :value="pocket[col.key]"
              :row="pocket"
              :format="col.format"
              :cellClass="col.cellClass"
            />
          </td>

          <td>
            <PocketActions
              :pocket="pocket"
              @reply="goToAnswer"
              @details="openDetailsModal"
            />
          </td>
        </tr>
      </tbody>

      <tfoot v-if="totalPages">
        <tr>
          <td :colspan="columns.length + 2" class="p-4">
            <div class="flex justify-center">
              <Pagination v-model:current-page="currentPage" :total-pages="totalPages" />
            </div>
          </td>
        </tr>
      </tfoot>
    </table>

    <DetailsModal v-model="showModal" :pocket="selectedPocket" @close="clearPocket" />
  </div>
</template>

<script setup lang="ts">
import PocketCell from "./Cell.vue";
import PocketActions from "./Actions.vue";
import Pagination from "@/components/ui/Pagination.vue";
import DetailsModal from "../DetailsModal.vue";
import { storeToRefs } from "pinia";
import { ref } from "vue";
import { usePocketStore } from "@/stores/pockets";
import { TYPE_REQUEST, typeColors, type Pocket } from "@/types/pockets";
import { useLookupsStore } from "@/stores/lookups";
import { useDate } from "@/composables/useDate";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";

const pocketStore = usePocketStore();
const { pockets, currentPage, perPage, totalPages, selectedType, selectedPocket } = storeToRefs(pocketStore);
const { setPocket, clearPocket } = pocketStore;

const lookupsStore = useLookupsStore();
const { state } = storeToRefs(lookupsStore);

const { formatDate } = useDate();
const { t } = useI18n();
const router = useRouter();

const showModal = ref(false);

const filterItems = (val:number = 0) => {
   selectedType.value = val
}

const openDetailsModal = (pocket: Pocket) => {
  setPocket(pocket)
  showModal.value = true;
};

const goToAnswer = (pocket: Pocket) => {
  setPocket(pocket)
  router.push(`/pocket/admin/${pocket.id}/answer`);
}

const columns = [
  {
    key: "title",
    label: "Title",
    format: (val: string) => (val.length > 40 ? val.slice(0, 40) + "…" : val),
  },
  {
    key: "type",
    label: "Type",
    format: (_: any, pocket: any) => t(state.value[pocket.type]),
    cellClass: (pocket: any) => `px-2 py-1 rounded text-sm ${typeColors[pocket.type]}`,
  },
  {
    key: "description",
    label: "Description",
    format: (val: string) => (val.length > 30 ? val.slice(0, 30) + "…" : val),
  },
  {
    key: "dateTime",
    label: "Time",
    format: (_: any, pocket: any) => formatDate(pocket.dateTime.date),
  },
];
</script>
