<script setup lang="ts">
import { useContent } from "~/composables/useContent";
/* The footer from farabiclinics.com — same layout, logos, links and colours (#F8F8F8). */
const { isAr, locale } = useContent();
const A = (p: string) => `https://farabiclinics.com/_amplify/image?url=${encodeURIComponent(p)}&w=320&q=100`;
const PAY = [
  { src: "/images/payment/master-visa-mada.png", alt: "mada, Visa, Mastercard", h: "h-[30px]" },
  { src: "/images/payment/apple-pay.png", alt: "Apple Pay", h: "h-[32px]" },
  { src: "/images/payment/stc.svg", alt: "stc pay", h: "h-[16px]" },
  { src: "/images/payment/tabby.svg", alt: "tabby", h: "h-[22px]" },
  { src: "/images/payment/tamara.svg", alt: "tamara", h: "h-[18px]" },
];
const SOCIAL = [
  ["insta", "Instagram", "https://www.instagram.com/farabiclinics/"],
  ["snapchat", "Snapchat", "https://www.snapchat.com/add/farabiclinics"],
  ["tiktok", "TikTok", "https://www.tiktok.com/@farabiclinics"],
  ["twitter", "X (Twitter)", "https://twitter.com/farabiclinics"],
  ["youtube", "YouTube", "https://www.youtube.com/channel/UCLbUFJ2sCvJTYOKZpp6AatA"],
  ["facebook", "Facebook", "https://www.facebook.com/Farabiclinics/"],
  ["whatsapp", "WhatsApp", "https://wa.me/966112027500"],
];
const BADGES = [
  { src: "/images/companies/maroof.png", alt: "Maroof", h: "h-[40px]" },
  { src: "/images/companies/vision.png", alt: "Saudi Vision 2030", h: "h-[43px]" },
  { src: "/images/companies/certified.png", alt: "ISO 9001 certified", h: "h-[56px]" },
];
const L = computed(() => isAr.value
  ? { brand: "عيادات الفارابي", search: "البحث عن", hoursT: "ساعات العمل الرسمية", connect: "تواصل معنا",
      links: ["الصفحة الرئيسية", "الخدمات", "الأطباء", "الفروع", "الشروط والأحكام", "سياسة الخصوصية"],
      hours: ["من السبت إلى الخميس", "من الساعة ٨ صباحًا إلى الساعة ١٢ منتصف الليل", "يوم الجمعة من الساعة ٤ مساءً إلى الساعة ١٢ منتصف الليل"],
      rights: "جميع الحقوق محفوظة لعيادات الفارابي 2026", vat: "الرقم الضريبي: 310149582700003 - رقم السجل: 1010466760" }
  : { brand: "Farabi Clinics", search: "Search For", hoursT: "Official working hours", connect: "Connect with us",
      links: ["Home", "Services", "Doctors", "Branches", "Terms & Conditions", "Privacy Policy"],
      hours: ["Saturday to Thursday", "From 8 am to 12 am", "Friday from 4 pm to 12 am"],
      rights: "All Rights Reserved for Farabi Clinics 2026", vat: "VAT No: 310149582700003 - Reg No: 1010466760" });
const hrefs = computed(() => ["", "/book-now", "/doctors", "/branches", "/terms-and-conditions", "/privacy-policy"].map((p) => `https://farabiclinics.com/${locale.value}${p}`));
</script>
<template>
  <footer class="bg-[#f8f8f8] pb-24 lg:pb-0">
    <div class="mx-auto max-w-[1200px] px-4 pb-8 pt-12">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <a :href="hrefs[0]" class="inline-flex items-center gap-3">
            <img :src="A('/images/logo.png')" alt="" class="h-[53px] w-auto">
            <span class="text-[20px] font-bold text-[#c21c22]">{{ L.brand }}</span>
          </a>
          <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3" dir="ltr">
            <img v-for="p in PAY" :key="p.src" :src="A(p.src)" :alt="p.alt" :class="[p.h, 'w-auto']">
          </div>
        </div>
        <div>
          <h3 class="text-[17px] font-bold">{{ L.search }}</h3>
          <ul class="mt-4 grid gap-3">
            <li v-for="(x, k) in L.links" :key="x"><a :href="hrefs[k]" target="_blank" rel="noreferrer" class="text-[16px] text-[#8a8a8a] transition-colors hover:text-[#c21c22]">{{ x }}</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-[17px] font-bold">{{ L.hoursT }}</h3>
          <ul class="mt-4 grid gap-3 text-[16px] text-[#8a8a8a]"><li v-for="h in L.hours" :key="h">{{ h }}</li></ul>
        </div>
        <div>
          <h3 class="text-[17px] font-bold">{{ L.connect }}</h3>
          <div class="mt-4 flex flex-wrap gap-2">
            <a v-for="[k, label, url] in SOCIAL" :key="k" :href="url" target="_blank" rel="noreferrer" :aria-label="label" class="transition-transform hover:-translate-y-0.5">
              <img :src="A(`/images/social/${k}.svg`)" alt="" class="size-[35px]">
            </a>
          </div>
        </div>
      </div>
      <div class="mt-10 flex flex-col gap-6 border-t border-black/6 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div class="text-[16px]">{{ L.rights }}</div>
          <div class="mt-1 text-[15px] text-[#8a8a8a]">{{ L.vat }}</div>
        </div>
        <div class="flex items-center gap-5">
          <img v-for="b in BADGES" :key="b.src" :src="A(b.src)" :alt="b.alt" :class="[b.h, 'w-auto']">
        </div>
      </div>
    </div>
  </footer>
</template>
