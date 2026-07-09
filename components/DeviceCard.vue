<script setup lang="ts">
import type { Device } from '~/lib/types';

defineProps<{
  device: Device
}>();
</script>

<template>
  <article 
    class="device-card h-100 p-3 border rounded shadow-sm d-flex flex-column transition-card" 
    :aria-labelledby="`title-${device.id}`"
  >
    <div class="image-wrapper d-flex align-items-center justify-content-center mb-3 rounded py-4">
      <img 
        :src="device.image" 
        :alt="`Image of ${device.brand} ${device.model}`" 
        loading="lazy"
        class="img-fluid object-fit-contain h-100"
      />
    </div>

    <div class="card-body d-flex flex-column flex-grow-1 p-0">
      <span class="brand-tag text-uppercase small fw-semibold tracking-normal mb-1">
        {{ device.brand }}
      </span>
      <h3 :id="`title-${device.id}`" class="h5 fw-bold card-title-theme mb-2">
        {{ device.model }}
      </h3>

      <p class="description small mb-3 text-muted-theme">
        <slot name="description">
          {{ `${Object.values(device.specs).join(' ')}` }}
        </slot>
      </p>

      <div class="mt-auto pt-2 d-flex justify-content-between align-items-center border-top">
        <span class="price-display fw-bold h5 mb-0">
          {{ device.priceMDL }} MDL
        </span>
        <NuxtLink 
          :to="`/devices/${device.id}`" 
          class="action-btn btn btn-primary px-3 py-2 btn-sm text-decoration-none text-center font-weight-bold"
          :aria-label="`View details for ${device.model}`"
        >
          Details
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.device-card {
  background-color: var(--theme-surface, #ffffff);
  border-color: var(--theme-border, #dee2e6) !important;
}

/* Efect de hover minimalist folosind tranzitiile native */
.transition-card {
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
}
.device-card:hover {
  transform: translateY(-4px);
}

/* Stilizare accesibilitate tastatură */
.action-btn:focus-visible,
.device-card:focus-within {
  outline: 3px solid var(--theme-focus, #007bff);
  outline-offset: 2px;
}

.image-wrapper {
  background-color: var(--theme-image-bg, #f8f9fa);
  height: 200px;
}

.brand-tag {
  color: var(--theme-text-muted, #6c757d);
}

.card-title-theme {
  color: var(--theme-text-main, #212529);
}

.price-display {
  color: var(--theme-text-main, #212529);
}

.border-top {
  border-top-color: var(--theme-border, #dee2e6) !important;
}

.action-btn {
  background-color: var(--theme-primary, #0d6efd) !important;
  border-color: var(--theme-primary, #0d6efd) !important;
  color: var(--theme-primary-text, #ffffff) !important;
}

.action-btn:hover {
  background-color: var(--theme-primary-hover, #0b5ed7) !important;
}

.text-muted-theme {
  color: var(--theme-text-muted, #6c757d);
}
</style>