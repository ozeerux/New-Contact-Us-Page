<script setup lang="ts">
import { PHONE, PHONE_SHOW, WA_URL, useContent } from "~/composables/useContent";
const { t, two } = useContent();
const c = computed(() => t.value.c3);
const open = ref(0);
const onEnter = (el: Element) => { const e = el as HTMLElement; e.style.height = "0"; requestAnimationFrame(() => { e.style.height = e.scrollHeight + "px"; }); };
const onAfter = (el: Element) => { (el as HTMLElement).style.height = "auto"; };
const onLeave = (el: Element) => { const e = el as HTMLElement; e.style.height = e.scrollHeight + "px"; requestAnimationFrame(() => { e.style.height = "0"; }); };
</script>
<template>
  <section class="mx-auto grid max-w-[1200px] gap-8 px-4 pt-20 sm:pt-28 lg:grid-cols-12 lg:gap-12">
    <div class="lg:col-span-5">
      <div class="lg:sticky lg:top-24">
        <SectionTag>{{ c.faqPill }}</SectionTag>
        <h2 class="mt-5 text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.05]">{{ c.faqTitle }}</h2>
        <p class="mt-4 max-w-[40ch] text-[16px] leading-relaxed text-[#5b5b5b]">{{ c.faqSub }}</p>
        <div class="mt-8 rounded-[24px] bg-[#fdf2f2] p-6">
          <div class="text-[18px] font-bold">{{ t.faq.more }}</div>
          <div class="mt-4 flex flex-wrap gap-2">
            <a :href="WA_URL" target="_blank" rel="noreferrer" class="inline-flex h-11 items-center gap-2 rounded-full bg-[#c21c22] px-5 text-[14.5px] text-white transition-colors hover:bg-black"><AppIcon name="wa" class="size-[18px]" />{{ c.cards[1].t }}</a>
            <a :href="`tel:${PHONE}`" class="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[14.5px] text-black ring-1 ring-black/10 transition-shadow hover:ring-[#c21c22]"><AppIcon name="phone" class="size-[18px]" /><span dir="ltr">{{ PHONE_SHOW }}</span></a>
          </div>
        </div>
      </div>
    </div>
    <div class="border-t border-black/8 lg:col-span-7">
      <div v-for="(it, i) in t.faq.items" :key="it.q" class="border-b border-black/8">
        <button type="button" :aria-expanded="open === i" class="group flex w-full items-start gap-4 py-6 text-start" @click="open = open === i ? -1 : i">
          <span dir="ltr" :class="['pt-1 text-[14px] tabular-nums transition-colors', open === i ? 'text-[#c21c22]' : 'text-[#9ca3af]']">{{ two(i) }}</span>
          <span :class="['flex-1 text-[18px] font-semibold leading-snug transition-colors sm:text-[20px]', open === i ? 'text-black' : 'text-[#333333] group-hover:text-black']">{{ it.q }}</span>
          <span :class="['grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300', open === i ? 'rotate-45 bg-[#c21c22] text-white' : 'bg-[#f4f4f4] text-black group-hover:bg-[#fdf2f2]']"><AppIcon name="plus" class="size-4" /></span>
        </button>
        <Transition @enter="onEnter" @after-enter="onAfter" @leave="onLeave">
          <div v-if="open === i" class="overflow-hidden transition-[height] duration-[350ms] ease-[cubic-bezier(.16,1,.3,1)]">
            <p class="max-w-[56ch] pb-6 pe-12 ps-10 text-[15.5px] leading-relaxed text-[#5b5b5b]">{{ it.a }}</p>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>
