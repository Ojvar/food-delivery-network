<template>
  <q-page padding>
    <div class="row justify-center">
      <q-card flat bordered class="col-12 col-sm-10 col-md-6">
        <q-card-section>
          <div class="text-h6">System status</div>
          <div class="text-caption text-grey-7">API: {{ apiBaseUrl }}</div>
        </q-card-section>

        <q-separator />

        <q-list>
          <q-item v-for="check in checks" :key="check.label">
            <q-item-section>
              <q-item-label>{{ check.label }}</q-item-label>
              <q-item-label caption>{{ check.detail }}</q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-badge :color="badgeColor(check.state)" :label="check.state" />
            </q-item-section>
          </q-item>
        </q-list>

        <q-card-actions align="right">
          <q-btn
            flat
            color="primary"
            icon="refresh"
            label="Refresh"
            :loading="loading"
            @click="refresh"
          />
        </q-card-actions>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { apiBaseUrl } from '@/config';
import { fetchHealth } from '@/services/health';

type CheckState = 'checking' | 'up' | 'down';

interface CheckRow {
  label: string;
  state: CheckState;
  detail: string;
}

const loading = ref(false);
const checks = ref<CheckRow[]>([
  { label: 'API', state: 'checking', detail: 'GET /health' },
  { label: 'Database', state: 'checking', detail: 'GET /health/ready' },
]);

function badgeColor(state: CheckState): string {
  if (state === 'up') {
    return 'positive';
  }
  if (state === 'down') {
    return 'negative';
  }
  return 'grey';
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function refresh(): Promise<void> {
  loading.value = true;
  const [liveness, readiness] = await Promise.allSettled([
    fetchHealth('/health'),
    fetchHealth('/health/ready'),
  ]);

  checks.value = [
    liveness.status === 'fulfilled'
      ? {
          label: 'API',
          state: liveness.value.body.status === 'ok' ? 'up' : 'down',
          detail: `HTTP ${liveness.value.httpStatus} at ${liveness.value.body.timestamp}`,
        }
      : { label: 'API', state: 'down', detail: errorMessage(liveness.reason) },
    readiness.status === 'fulfilled'
      ? {
          label: 'Database',
          state: readiness.value.body.checks?.database === 'up' ? 'up' : 'down',
          detail: `HTTP ${readiness.value.httpStatus}`,
        }
      : { label: 'Database', state: 'down', detail: errorMessage(readiness.reason) },
  ];
  loading.value = false;
}

onMounted(() => {
  void refresh();
});
</script>
