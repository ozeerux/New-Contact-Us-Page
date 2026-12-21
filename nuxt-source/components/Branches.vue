<script setup lang="ts">
import { EN_CITIES, mapsUrl, useContent } from "~/composables/useContent";
/* Branches: city rows that open to their branches, next to a live Google map. */
const { t, isAr, two, nf, locale } = useContent();
const c = computed(() => t.value.c3);
const cities = computed(() => [0, 1, 2, 3].map((k) => ({
  name: t.value.cities[k]?.name ?? t.value.lead.regions[k],
  list: t.value.cities[k]?.list ?? [t.value.lead.regions[k]],
})));
const city = ref(0);
const branch = ref(0);
const cur = computed(() => cities.value[city.value]);
const b = computed(() => cur.value.list[branch.value] ?? cur.value.list[0]);
const mapSrc = computed(() => `https://www.google.com/maps?q=${encodeURIComponent(`Farabi Clinics ${b.value} ${EN_CITIES[city.value]}`)}&z=14&output=embed`);
const count = (n: number) => `${nf(n)} ${isAr.value ? (n > 2 && n < 11 ? "فروع" : "فرع") : n === 1 ? "branch" : "branches"}`;
function pick(k: number) { city.value = k; branch.value = 0; }
const onEnter = (el: Element) => { const e = el as HTMLElement; e.style.height = "0"; requestAnimationFrame(() => { e.style.height = e.scrollHeight + "px"; }); };
const onAfter = (el: Element) => { (el as HTMLElement).style.height = "auto"; };
const onLeave = (el: Element) => { const e = el as HTMLElement; e.style.height = e.scrollHeight + "px"; requestAnimationFrame(() => { e.style.height = "0"; }); };
</script>
<template>
  <section id="branches" class="mx-auto max-w-[1200px] scroll-mt-24 px-4 pt-20 sm:pt-28">
    <SectionTag>{{ c.findPill }}</SectionTag>
    <h2 class="mt-5 text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.05]">{{ c.findTitle }}</h2>

    <div class="mt-8 grid gap-6 lg:grid-cols-12">
      <div class="divide-y divide-black/8 border-y border-black/8 lg:col-span-5">
        <div v-for="(x, k) in cities" :key="x.name">
          <button type="button" :aria-expanded="city === k" class="group flex w-full items-center gap-4 py-5 text-start" @click="pick(k)">
            <span dir="ltr" :class="['text-[15px] tabular-nums transition-colors', city === k ? 'text-[#c21c22]' : 'text-[#9ca3af]']">{{ two(k) }}</span>
            <span :class="['flex-1 text-[26px] font-bold leading-none transition-colors sm:text-[30px]', city === k ? 'text-black' : 'text-[#a6a6a6] group-hover:text-[#4d4d4d]']">{{ x.name }}</span>
            <span :class="['rounded-full px-3 py-1 text-[13px] transition-colors', city === k ? 'bg-[#c21c22] text-white' : 'bg-[#f4f4f4] text-[#6b7280]']">{{ count(x.list.length) }}</span>
          </button>
          <Transition @enter="onEnter" @after-enter="onAfter" @leave="onLeave">
            <div v-if="city === k" class="overflow-hidden transition-[height] duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)]">
              <div class="flex flex-wrap gap-2 pb-5 ps-10">
                <button v-for="(name, i) in x.list" :key="name" type="button" :aria-pressed="branch === i"
                  :class="['rounded-full px-3.5 py-1.5 text-[13.5px] transition-colors', branch === i ? 'bg-black text-white' : 'bg-[#fdf2f2] text-black hover:bg-[#fbe7e7]']"
                  @click="branch = i">{{ name }}</button>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <div class="lg:col-span-7">
        <div class="relative h-[360px] overflow-hidden rounded-[28px] bg-[#f4f4f4] lg:h-full lg:min-h-[440px]">
          <iframe :key="mapSrc" :title="b" :src="mapSrc" loading="lazy" class="absolute inset-0 size-full border-0" referrerpolicy="no-referrer-when-downgrade" />
          <div class="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[18px] bg-white p-3 ps-4 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.35)]">
            <div class="min-w-0">
              <div class="truncate text-[15px] font-semibold">{{ b }}</div>
              <div class="text-[13px] text-[#6b7280]">{{ cur.name }}</div>
            </div>
            <a :href="mapsUrl(b, EN_CITIES[city])" target="_blank" rel="noreferrer" class="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#c21c22] px-5 text-[14px] text-white transition-colors hover:bg-black">
              <AppIcon name="pin" class="size-4" />{{ c.directions }}
            </a>
          </div>
        </div>
      </div>
    </div>
    <a :href="`https://farabiclinics.com/${locale}/branches`" target="_blank" rel="noreferrer" class="mt-5 inline-flex items-center gap-2 text-[14.5px] font-medium text-[#c21c22]">{{ c.allBranches }} <span class="rtl:rotate-180">→</span></a>
  </section>
</template>
