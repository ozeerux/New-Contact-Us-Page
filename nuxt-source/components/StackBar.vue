<script setup lang="ts">
import { useContent } from "~/composables/useContent";
/* Top bar: logo · "Contact page [Claude's stack | Live site stack]" · language */
const { isAr, locale } = useContent();
const cfg = useRuntimeConfig();
const root = cfg.public.siteRoot;
const base = cfg.app.baseURL;
const switchLocalePath = useSwitchLocalePath();
const labels = computed(() => (isAr.value ? ["تقنية Claude", "تقنية الموقع الحالي"] : ["Claude's stack", "Live site stack"]));
const short = computed(() => (isAr.value ? ["Claude", "الموقع الحالي"] : ["Claude", "Live site"]));
const nextHref = computed(() => `${root}/share/${locale.value}/v2/`);
</script>
<template>
  <header class="sticky top-0 z-50 border-b border-black/6 bg-white/90 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-3 sm:px-4">
      <a :href="`${root}/`" class="shrink-0"><img :src="`${base}logo.png`" :alt="isAr ? 'عيادات الفارابي' : 'Farabi Clinics'" class="h-9 w-auto sm:h-10"></a>
      <div class="flex items-center gap-3 text-[13px] sm:text-[14px]">
        <span class="hidden text-[#6b7280] md:inline">{{ isAr ? "صفحة التواصل" : "Contact page" }}</span>
        <nav class="inline-flex rounded-full bg-white p-1 ring-1 ring-black/10">
          <a :href="nextHref" class="whitespace-nowrap rounded-full px-3 py-1.5 text-[#6b7280] transition-colors hover:text-black sm:px-4"><span class="sm:hidden">{{ short[0] }}</span><span class="hidden sm:inline">{{ labels[0] }}</span></a>
          <span aria-current="page" class="whitespace-nowrap rounded-full bg-[#c21c22] px-3 py-1.5 text-white sm:px-4"><span class="sm:hidden">{{ short[1] }}</span><span class="hidden sm:inline">{{ labels[1] }}</span></span>
        </nav>
      </div>
      <NuxtLink :to="switchLocalePath(isAr ? 'en' : 'ar')" class="shrink-0 rounded-full border border-black/10 px-3.5 py-1.5 text-[13.5px] hover:border-[#c21c22]">{{ isAr ? "English" : "العربية" }}</NuxtLink>
    </div>
  </header>
</template>
