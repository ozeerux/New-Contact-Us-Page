<script setup lang="ts">
import { PHONE, PHONE_SHOW, WA_URL, CLINIC_PHOTO, useContent } from "~/composables/useContent";
/* Form first: blurred clinic photo, headline on one side, booking form on the other. */
const { t } = useContent();
const c = computed(() => t.value.c3);
</script>
<template>
  <section id="book" class="mx-auto max-w-[1400px] scroll-mt-24 px-3 pt-3 sm:px-4 sm:pt-4">
    <div class="relative overflow-hidden rounded-[24px] bg-[#1a1a1a] sm:rounded-[28px]">
      <img :src="CLINIC_PHOTO" alt="" class="absolute inset-0 size-full scale-[1.03] object-cover blur-[2px]">
      <div class="absolute inset-0 bg-black/55" />
      <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/10 rtl:bg-gradient-to-l" />
      <div class="relative mx-auto grid max-w-[1200px] items-center gap-6 px-4 py-6 sm:gap-10 sm:px-8 sm:py-10 lg:grid-cols-12 lg:px-6 lg:py-14">
        <div class="text-white lg:col-span-6">
          <SectionTag dark>{{ c.pill }}</SectionTag>
          <h1 class="mt-3 text-[clamp(28px,4vw,52px)] font-bold leading-[1.05] sm:mt-4">{{ c.formTitle }}</h1>
          <p class="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[#d6d6d6] sm:text-[16.5px]">{{ c.formSub }}</p>
          <ul class="mt-6 hidden gap-3 sm:grid">
            <li v-for="p in t.lead.points" :key="p" class="flex items-start gap-3 text-[15px]">
              <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#c21c22] text-white"><AppIcon name="check" class="size-3" /></span>{{ p }}
            </li>
          </ul>
          <div class="mt-7 hidden flex-wrap gap-2 lg:flex">
            <a :href="`tel:${PHONE}`" class="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-[14.5px] text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20"><AppIcon name="phone" class="size-[18px]" /><span dir="ltr">{{ PHONE_SHOW }}</span></a>
            <a :href="WA_URL" target="_blank" rel="noreferrer" class="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-[14.5px] text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20"><AppIcon name="wa" class="size-[18px]" />{{ c.cards[1].t }}</a>
          </div>
        </div>
        <div class="lg:col-span-6">
          <LeadForm />
          <p class="mt-3 px-2 text-[12.5px] leading-relaxed text-[#c4c4c4]">{{ c.note }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
