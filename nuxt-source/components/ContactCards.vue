<script setup lang="ts">
import { PHONE, PHONE_SHOW, WA_SHOW, WA_URL, useContent } from "~/composables/useContent";
const { t, locale } = useContent();
const c = computed(() => t.value.c3);
const cards = computed(() => [
  { icon: "phone", ...c.value.cards[0], v: PHONE_SHOW, href: `tel:${PHONE}`, ltr: true },
  { icon: "wa", ...c.value.cards[1], v: WA_SHOW, href: WA_URL, ltr: true, ext: true },
  { icon: "pin", ...c.value.cards[2], v: c.value.allBranches, href: `https://farabiclinics.com/${locale.value}/branches`, ext: true },
  { icon: "cal", ...c.value.cards[3], v: null, href: null, hours: t.value.hours },
] as any[]);
</script>
<template>
  <section class="mx-auto grid max-w-[1200px] grid-cols-1 gap-3 px-4 pt-8 sm:grid-cols-2 sm:pt-12 lg:grid-cols-4">
    <div v-for="(x, i) in cards" :key="x.t" v-reveal="i * 0.06" class="h-full">
      <component :is="x.href ? 'a' : 'div'" :href="x.href || undefined" :target="x.ext ? '_blank' : undefined" rel="noreferrer"
        :class="['group flex h-full flex-row items-start gap-4 rounded-[22px] bg-[#fdf2f2] p-5 ring-1 ring-[#c21c22]/6 sm:flex-col sm:gap-0 sm:p-6', x.href ? 'transition-colors hover:bg-[#fbe7e7]' : '']">
        <span class="grid size-11 shrink-0 place-items-center rounded-full bg-[#c21c22] text-white transition-colors group-hover:bg-black"><AppIcon :name="x.icon" class="size-[18px]" /></span>
        <div class="min-w-0">
          <div class="text-[18px] font-bold sm:mt-10 sm:text-[19px]">{{ x.t }}</div>
          <p v-if="x.d" class="mt-1 text-[14px] leading-relaxed text-[#5b5b5b] sm:mt-1.5">{{ x.d }}</p>
          <div v-if="x.hours" class="mt-1.5 grid gap-0.5 text-[14px] text-[#5b5b5b]"><span v-for="h in x.hours" :key="h">{{ h }}</span></div>
          <div v-if="x.v" :dir="x.ltr ? 'ltr' : undefined" :class="['mt-2 text-[15px] font-medium sm:mt-3', x.ltr ? 'rtl:text-right' : 'text-[#c21c22]']">{{ x.v }}</div>
        </div>
      </component>
    </div>
  </section>
</template>
