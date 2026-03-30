const DesktopView = {
  name: 'DesktopView',
  template: '#tpl-desktop',
  setup() {
    const { ref, computed, onMounted, onUnmounted } = Vue;
    const store = AppStore;

    // 实时时间
    const now = ref(new Date());
    let timer = null;

    onMounted(() => {
      timer = setInterval(() => { now.value = new Date(); }, 1000);
    });
    onUnmounted(() => {
      clearInterval(timer);
    });

    const bigTime = computed(() => {
      const h = now.value.getHours().toString().padStart(2, '0');
      const m = now.value.getMinutes().toString().padStart(2, '0');
      return `${h}:${m}`;
    });

    const bigDate = computed(() => {
      const d = now.value;
      const weeks = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
      return `${d.getMonth()+1}月${d.getDate()}日  ${weeks[d.getDay()]}`;
    });

    const currentPageItems = computed(() => {
      const page = store.desktopPages[store.currentPage];
      if (!page) return [];
      // 展平为 20 格（5行4列）
      const flat = [];
      for (let i = 0; i < 20; i++) {
        flat.push(page[i] || null);
      }
      return flat;
    });

    return { store, bigTime, bigDate, currentPageItems };
  }
};
