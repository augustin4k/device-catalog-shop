<script setup lang="ts">
const route = useRoute();
const router = useRouter();

const uniqueBrands = [
  'Samsung', 'Apple',
  'Xiaomi', 'Google',
  'Motorola', 'TCL',
  'Huawei', 'Nokia'
];

const filters = ref({
  brand: (route.query.brand as string) || '',
  sortBy: (route.query.sortBy as string) || 'price_asc',
  page: parseInt(route.query.page as string || '1', 10)
});

// const error = true;
// const { data, status } = await useFetch('/api/devices', {
const { data, status, error } = await useFetch('/api/devices', {
  query: filters
});

const changePage = (newPage: number) => {
  filters.value.page = newPage;
  updateUrl();
};

const handleFilterChange = () => {
  filters.value.page = 1;
  updateUrl();
};

const resetFilters = () => {
  filters.value.brand = '';
  filters.value.sortBy = 'price_asc';
  filters.value.page = 1;
  updateUrl();
};

const updateUrl = () => {
  router.push({
    query: {
      brand: filters.value.brand || undefined,
      sortBy: filters.value.sortBy,
      page: filters.value.page > 1 ? filters.value.page.toString() : undefined
    }
  });

  if (import.meta.client) {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' 
    });
  }
};
</script>

<template>
  <main class="page-theme-bg min-vh-100 py-4">
    <div class="container">
      <div class="row g-4">
        <aside class="col-12 col-md-4 col-lg-3" aria-label="Catalog Filters">
          <div class="p-3 filter-panel-bg rounded border shadow-sm">
            <h2 class="h5 mb-3 theme-label">Filters</h2>
  
            <div class="mb-3">
              <label for="brand-select" class="form-label fw-bold">Brand</label>
              <select id="brand-select" v-model="filters.brand" class="form-select" @change="handleFilterChange">
                <option value="">All Brands</option>
                <option v-for="b in uniqueBrands" :key="b" :value="b">{{ b }}</option>
              </select>
            </div>
  
            <div class="mb-3">
              <label for="sort-select" class="form-label">Sort By</label>
              <select id="sort-select" v-model="filters.sortBy" class="form-select" @change="handleFilterChange">
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="brand">Alphabetical</option>
              </select>
            </div>
          </div>
        </aside>
  
        <section class="col-12 col-md-8 col-lg-9" aria-live="polite">
          <div v-if="status === 'pending'" class="d-flex justify-content-center my-5" aria-busy="true">
            <div class="spinner-border text-primary" role="status">
              <span class="visually-hidden">Loading catalog items...</span>
            </div>
          </div>
  
          <div v-else-if="error" class="alert alert-danger" role="alert">
            <h4 class="alert-heading">Failed to fetch catalog data</h4>
            <p class="mb-0">Please check your network connection or try refreshing the page.</p>
          </div>
  
          <div v-else-if="!data || !data.items || data.items.length === 0" class="text-center py-5">
            <p class="lead text-muted">No devices match your selected search criteria.</p>
            <button class="btn btn-outline-secondary btn-sm" @click="resetFilters">Clear Filters</button>
          </div>
  
          <div v-else>
            <div class="row g-4 mb-4">
              <div v-for="device in data.items" :key="device.id" class="col-12 col-sm-6 col-lg-4">
                <DeviceCard :device="device" />
              </div>
            </div>
  
            <nav v-if="data.pagination && data.pagination.totalPages > 1" aria-label="Catalog pages navigation">
              <ul class="pagination justify-content-center">
  
                <li class="page-item" :class="{ disabled: data.pagination.currentPage === 1 }">
                  <button class="page-item btn btn-link page-link text-decoration-none"
                    :disabled="data.pagination.currentPage === 1" @click="changePage(data.pagination.currentPage - 1)">
                    Previous
                  </button>
                </li>
  
                <li v-for="page in data.pagination.totalPages" :key="page" class="page-item"
                  :class="{ active: data.pagination.currentPage === page }">
                  <button class="page-link" :aria-current="data.pagination.currentPage === page ? 'page' : undefined"
                    @click="changePage(page)">
                    {{ page }}
                  </button>
                </li>
  
                <li class="page-item" :class="{ disabled: data.pagination.currentPage === data.pagination.totalPages }">
                  <button class="page-item btn btn-link page-link text-decoration-none"
                    :disabled="data.pagination.currentPage === data.pagination.totalPages"
                    @click="changePage(data.pagination.currentPage + 1)">
                    Next
                  </button>
                </li>
  
              </ul>
            </nav>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

<style scoped>
.filter-panel-bg {
  background-color: var(--theme-surface);
  border: 1px solid var(--theme-border);
}

.form-label, .theme-label, .theme-text {
  color: var(--theme-text-main);
}

.page-theme-bg {
  background-color: var(--theme-background, #f8f9fa) !important;
  color: var(--theme-text-main, #212529);
}

.title-theme {
  color: var(--theme-text-main, #212529);
}

.filter-panel-bg {
  background-color: var(--theme-surface, #ffffff) !important;
  border-color: var(--theme-border, #dee2e6) !important;
}

.select-theme {
  background-color: var(--theme-surface, #ffffff);
  color: var(--theme-text-main, #212529);
  border-color: var(--theme-border, #dee2e6);
}

.select-theme:focus {
  border-color: var(--theme-focus, #0d6efd);
  box-shadow: 0 0 0 0.25rem var(--theme-focus-shadow, rgba(13, 110, 253, 0.25));
}
</style>