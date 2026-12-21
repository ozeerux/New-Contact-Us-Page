<script setup lang="ts">
defineProps<{ dark?: boolean }>();
</script>
<template>
  <span :class="['inline-flex w-fit items-center gap-3 text-[12.5px] font-semibold uppercase tracking-[0.14em]', dark ? 'text-white' : 'text-[#c21c22]']">
    <slot />
    <span :class="['h-px w-12 bg-gradient-to-r rtl:bg-gradient-to-l to-transparent', dark ? 'from-white/60' : 'from-[#c21c22]/70']" />
  </span>
</template>
