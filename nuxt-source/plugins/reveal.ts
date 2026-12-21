// v-reveal: fade/slide an element in when it scrolls into view.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("reveal", {
    getSSRProps: () => ({ class: "reveal" }),
    mounted(el: HTMLElement, binding) {
      el.classList.add("reveal");
      if (binding.value) el.style.transitionDelay = `${binding.value}s`;
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }), { rootMargin: "0px 0px -60px 0px" });
      io.observe(el);
    },
  });
});
