<script setup lang="ts">
import { useContent } from "~/composables/useContent";
/* Floating stack switch, shown once the visitor scrolls past the top. */
const { isAr, locale } = useContent();
const root = useRuntimeConfig().public.siteRoot;
const show = ref(false);
const onScroll = () => (show.value = window.scrollY > 280);
onMounted(() => { onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); });
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
</script>
<template>
  <div :class="['fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 transition-all duration-500', show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0']">
    <div class="flex items-center gap-2 rounded-full bg-black/85 p-1.5 ps-4 text-[13px] text-white shadow-[0_18px_40px_-12px_rgb(0_0_0/0.5)] backdrop-blur sm:text-[13.5px]">
      <span class="hidden text-white/60 sm:inline">{{ isAr ? "اختر التقنية" : "Choose stack" }}</span>
      <a :href="`${root}/share/${locale}/v2/`" class="whitespace-nowrap rounded-full px-3.5 py-2 text-white/80 transition-colors hover:bg-white/10 sm:px-4"><span class="sm:hidden">Claude</span><span class="hidden sm:inline">{{ isAr ? "تقنية Claude" : "Claude's stack" }}</span></a>
      <span aria-current="page" class="whitespace-nowrap rounded-full bg-[#c21c22] px-3.5 py-2 text-white sm:px-4"><span class="sm:hidden">{{ isAr ? "الموقع الحالي" : "Live site" }}</span><span class="hidden sm:inline">{{ isAr ? "تقنية الموقع الحالي" : "Live site stack" }}</span></span>
    </div>
  </div>
</template>
