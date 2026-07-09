<script setup lang="ts">
import type { Device } from '~/lib/types';

const route = useRoute();
const router = useRouter();
const deviceId = route.params.id as string;

const { data: device, error, status } = await useFetch<Device>(`/api/devices/${deviceId}`);

if (error.value || !device.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Device cannot be found',
    fatal: true
  });
}

useSeoMeta({
  title: `${device.value.brand} ${device.value.model} - Device Catalog`,
  ogTitle: `${device.value.brand} ${device.value.model}`,
  description: `Buy ${device.value.brand} ${device.value.model} (${Object.values(device.value.specs).join(', ')}) in MDL. Check out full technical specifications and details.`,
  ogDescription: `Buy ${device.value.brand} ${device.value.model} in MDL. Check out full technical specifications and details.`,
  ogImage: device.value.image,
  twitterCard: 'summary_large_image',
});
</script>

<template>
  <div class="page-theme-bg min-vh-100 py-5">
    <main class="container">

      <div class="mb-4">
        <NuxtLink to="/" class="btn btn-outline-theme btn-sm d-inline-flex align-items-center gap-2">
          ← Back to Catalog
        </NuxtLink>
      </div>

      <div v-if="status === 'pending'" class="d-flex justify-content-center my-5" aria-busy="true">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading device details...</span>
        </div>
      </div>

      <div v-else-if="device" class="row g-5 align-items-start">

        <div class="col-12 col-md-6">
          <div
            class="image-detail-wrapper p-4 border rounded d-flex align-items-center justify-content-center shadow-sm">
            <img :src="device.image" :alt="`Detailed view of ${device.brand} ${device.model}`"
              class="img-fluid object-fit-contain w-100 h-100" />
          </div>
        </div>

        <div class="col-12 col-md-6">
          <span class="text-uppercase small fw-bold text-muted-theme tracking-wider mb-1 d-block">
            {{ device.brand }}
          </span>
          <h1 class="fw-bold mb-3 title-theme">{{ device.model }}</h1>

          <div
            class="p-3 mb-4 rounded price-box-theme d-flex align-items-center justify-content-between border shadow-sm">
            <span class="text-muted-theme fw-medium">Price:</span>

            <div class="d-flex flex-column align-items-end">
              <template v-if="device.oldPriceMDL && device.oldPriceMDL > device.priceMDL">
                <span class="text-decoration-line-through small text-muted-theme mb-1">
                  {{ device.oldPriceMDL }} MDL
                </span>
                <span class="h3 fw-bold mb-0 text-danger-theme">
                  {{ device.priceMDL }} MDL
                </span>
              </template>

              <template v-else>
                <span class="h3 fw-bold mb-0 price-text-theme">
                  {{ device.priceMDL || device.oldPriceMDL || 0 }} MDL
                </span>
              </template>
            </div>
          </div>

          <div class="mb-4">
            <h2 class="h5 fw-bold mb-3 border-bottom pb-2 title-theme">Technical Specifications</h2>
            <div class="table-responsive">
              <table class="table table-sm custom-table mb-0">
                <tbody>
                  <tr v-for="(value, key) in device.specs" :key="key">
                    <td class="text-capitalize fw-semibold py-2 text-muted-theme" style="width: 35%">
                      {{ key }}
                    </td>
                    <td class="py-2 val-theme">{{ value }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </main>
  </div>
</template>

<style scoped>
.page-theme-bg {
  background-color: var(--theme-background, #f8f9fa) !important;
  color: var(--theme-text-main, #212529);
}

.title-theme {
  color: var(--theme-text-main, #212529);
}

.image-detail-wrapper {
  background-color: var(--theme-surface, #ffffff);
  border-color: var(--theme-border, #dee2e6) !important;
  height: 400px;
}

@media (max-width: 576px) {
  .image-detail-wrapper {
    height: 280px;
  }
}

.price-box-theme {
  background-color: var(--theme-surface, #ffffff);
  border-color: var(--theme-border, #dee2e6) !important;
}

.price-text-theme {
  color: var(--theme-text-main, #212529);
}

.text-muted-theme {
  color: var(--theme-text-muted, #6c757d) !important;
}

.btn-outline-theme {
  color: var(--theme-text-main, #212529);
  border-color: var(--theme-border, #dee2e6);
  background-color: var(--theme-surface, #ffffff);
}

.btn-outline-theme:hover {
  background-color: var(--theme-border, #dee2e6);
  color: var(--theme-text-main, #212529);
}

.val-theme {
  color: var(--theme-text-main, #212529);
}

.custom-table {
  color: var(--theme-text-main, #212529) !important;
}

.custom-table th,
.custom-table td {
  border-color: var(--theme-border, #dee2e6) !important;
  background-color: transparent !important;
}

.custom-table tbody tr:hover {
  background-color: var(--theme-border, rgba(0, 0, 0, 0.02)) !important;
}
</style>