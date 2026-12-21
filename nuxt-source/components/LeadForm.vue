<script setup lang="ts">
import { useContent } from "~/composables/useContent";
/* Booking form — the 4 fields the client asked for: Name, Region, Service, Mobile.
   Campaign / ad name / source come from the ad link and are sent with each lead.
   Built with Vant (Field, Popup, Picker, Button) like the live site, restyled to the Farabi design. */
const { t, isAr, nf } = useContent();
const cfg = useRuntimeConfig().public;
const f = computed(() => t.value.lead);
const c3 = computed(() => t.value.c3);

const MOBILE = /^5\d{8}$/;
const EN_REGIONS = ["Riyadh", "Madinah", "Dammam", "Khamis Mushait"];

const name = ref("");
const region = ref(0);
const service = ref("");
const phone = ref("");
const tried = ref(false);
const state = ref<"idle" | "sending" | "done">("idle");
const showPicker = ref(false);
const track = ref({ campaign: "", ad: "", source: "website" });

onMounted(() => {
  try {
    const q = new URLSearchParams(window.location.search);
    const saved = JSON.parse(sessionStorage.getItem("farabi-utm") || "null");
    const source = q.get("utm_source") || (q.get("ttclid") ? "tiktok" : q.get("ScCid") ? "snapchat" : "");
    const tr = { campaign: q.get("utm_campaign") || "", ad: q.get("utm_content") || q.get("ad") || "", source };
    if (tr.campaign || tr.ad || tr.source) { sessionStorage.setItem("farabi-utm", JSON.stringify(tr)); track.value = tr; }
    else if (saved) track.value = saved;
  } catch {}
});

const digits = computed(() => phone.value.replace(/\D/g, "").replace(/^(966|0)/, ""));
const errs = computed(() => ({ name: !name.value.trim(), service: !service.value, phone: !MOBILE.test(digits.value) }));
const columns = computed(() => f.value.services.map((s: string) => ({ text: s, value: s })));

async function submit() {
  tried.value = true;
  if (errs.value.name || errs.value.service || errs.value.phone) return;
  state.value = "sending";
  const lead = {
    date: new Date().toLocaleString("en-GB", { timeZone: "Asia/Riyadh" }),
    campaign: track.value.campaign, ad: track.value.ad, source: track.value.source,
    name: name.value.trim(), region: EN_REGIONS[region.value], service: service.value,
    phone: `+966${digits.value}`, page: window.location.pathname, lang: t.value.lang,
  };
  try {
    if (cfg.leadsEndpoint) await fetch(cfg.leadsEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(lead) });
    else console.info("[lead preview]", lead);
  } catch {}
  state.value = "done";
}
function reset() { state.value = "idle"; tried.value = false; name.value = ""; service.value = ""; phone.value = ""; }
</script>

<template>
  <div v-if="state === 'done'" class="rounded-[24px] bg-white p-5 py-12 text-center text-black shadow-[0_40px_90px_-40px_rgb(0_0_0/0.45)] sm:p-8">
    <span class="mx-auto grid size-16 place-items-center rounded-full bg-[#c21c22] text-white"><AppIcon name="check" class="size-8" /></span>
    <h3 class="mt-5 text-[22px] font-bold">{{ f.doneTitle }}</h3>
    <p class="mx-auto mt-2 max-w-[36ch] text-[15px] text-[#5b5b5b]">{{ f.doneText }}</p>
    <p v-if="!cfg.leadsEndpoint" class="mx-auto mt-4 max-w-[40ch] rounded-xl bg-[#fff6e5] px-3 py-2 text-[12.5px] text-[#8a5a00]">{{ f.notConnected }}</p>
    <button type="button" class="mt-6 inline-flex h-12 items-center rounded-full bg-[#f5f5f5] px-6 text-[14.5px] transition-colors hover:bg-black hover:text-white" @click="reset">{{ f.again }}</button>
  </div>

  <form v-else class="lead rounded-[24px] bg-white p-5 text-black shadow-[0_40px_90px_-40px_rgb(0_0_0/0.45)] sm:p-8" novalidate @submit.prevent="submit">
    <!-- Step 1 -->
    <div class="mb-4 flex items-center gap-3">
      <span class="grid size-7 place-items-center rounded-full bg-black text-[13px] font-bold text-white">{{ isAr ? "١" : 1 }}</span>
      <span class="text-[15px] font-bold">{{ c3.step1 }}</span>
      <span class="h-px flex-1 bg-black/10" />
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      <div>
        <label class="mb-2 block text-[14px] font-medium">{{ f.name }}<span class="text-[#ea5454]"> *</span></label>
        <van-field v-model="name" :placeholder="f.namePh" autocomplete="name" :class="{ 'is-bad': tried && errs.name }" />
        <p v-if="tried && errs.name" class="mt-1.5 text-[12.5px] text-[#ea5454]">{{ f.nameErr }}</p>
      </div>
      <div>
        <label class="mb-2 block text-[14px] font-medium">{{ f.phone }}<span class="text-[#ea5454]"> *</span></label>
        <div dir="ltr" :class="['phone flex h-12 items-center rounded-xl border bg-[#f5f5f5] focus-within:border-[#c21c22]', tried && errs.phone ? 'border-[#ea5454]' : 'border-transparent']">
          <span class="flex h-full shrink-0 items-center gap-1.5 whitespace-nowrap border-e border-black/10 px-3 text-[15px]">🇸🇦 +966</span>
          <van-field v-model="phone" type="tel" placeholder="5X XXX XXXX" autocomplete="tel-national" class="flex-1" />
        </div>
        <p v-if="tried && errs.phone" class="mt-1.5 text-[12.5px] text-[#ea5454]">{{ f.phoneErr }}</p>
      </div>
    </div>

    <!-- Step 2 -->
    <div class="mb-4 mt-7 flex items-center gap-3">
      <span class="grid size-7 place-items-center rounded-full bg-black text-[13px] font-bold text-white">{{ isAr ? "٢" : 2 }}</span>
      <span class="text-[15px] font-bold">{{ c3.step2 }}</span>
      <span class="h-px flex-1 bg-black/10" />
    </div>
    <label class="mb-2 block text-[14px] font-medium">{{ f.region }}<span class="text-[#ea5454]"> *</span></label>
    <div class="flex flex-wrap gap-2">
      <button v-for="(r, k) in f.regions" :key="r" type="button" :aria-pressed="region === k"
        :class="['inline-flex h-11 items-center gap-2 rounded-full px-4 text-[14.5px] transition-colors', region === k ? 'bg-[#c21c22] text-white' : 'bg-[#f5f5f5] text-black hover:bg-black/5']"
        @click="region = k">
        <AppIcon v-if="region === k" name="check" class="size-3.5" />{{ r }}
      </button>
    </div>

    <div class="mt-5">
      <label class="mb-2 block text-[14px] font-medium">{{ f.service }}<span class="text-[#ea5454]"> *</span></label>
      <van-field :model-value="service" readonly is-link arrow-direction="down" :placeholder="f.servicePh" :class="{ 'is-bad': tried && errs.service }" @click="showPicker = true" />
      <p v-if="tried && errs.service" class="mt-1.5 text-[12.5px] text-[#ea5454]">{{ f.serviceErr }}</p>
    </div>
    <van-popup v-model:show="showPicker" position="bottom" round teleport="body">
      <van-picker :title="f.service" :columns="columns" :confirm-button-text="isAr ? 'تم' : 'Done'" :cancel-button-text="isAr ? 'إلغاء' : 'Cancel'"
        @confirm="({ selectedOptions }: any) => { service = selectedOptions[0]?.value ?? ''; showPicker = false; }" @cancel="showPicker = false" />
    </van-popup>

    <div class="mt-8 flex flex-wrap items-center gap-4">
      <van-button round native-type="submit" class="lead-submit" :loading="state === 'sending'" :loading-text="f.sending">
        <span class="inline-flex items-center gap-3">{{ f.submit }}
          <span class="grid size-9 place-items-center rounded-full bg-white text-[#c21c22]"><AppIcon name="plus" class="size-4" /></span>
        </span>
      </van-button>
      <p class="flex items-center gap-1.5 text-[12.5px] text-[#6b7280]"><AppIcon name="lock" class="size-3.5 shrink-0" />{{ f.safe }}</p>
    </div>
  </form>
</template>
