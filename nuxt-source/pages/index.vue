<script setup lang="ts">
import { useContent } from "~/composables/useContent";
const { isAr } = useContent();
const head = useLocaleHead();
const base = useRuntimeConfig().app.baseURL;
useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang, dir: head.value.htmlAttrs?.dir },
  title: isAr.value ? "تواصل معنا — تقنية الموقع الحالي | عيادات الفارابي" : "Contact us — Live site stack | Farabi Clinics",
  link: [{ rel: "icon", href: `${base}favicon.png` }],
}));
</script>
<template>
  <div>
    <StackBar />
    <main>
      <HeroForm />
      <ContactCards />
      <Branches />
      <Faqs />
      <div class="h-20 sm:h-28" />
      <LiveFooter />
    </main>
    <FloatingSwitch />
  </div>
</template>
