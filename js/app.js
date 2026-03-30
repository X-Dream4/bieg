const { createApp, reactive, computed, ref, nextTick } = Vue;

// ===== 全局状态 =====
const AppStore = reactive({
  currentView: 'desktop',
  editMode: false,
  currentPage: 0,

  desktopPages: (() => {
    const saved = localStorage.getItem('desktopPages');
    if (saved) return JSON.parse(saved);
    // 默认第一页：铺满 DEFAULT_APPS 前20个
    const page0 = [];
    for (let i = 0; i < 20; i++) {
      page0.push(DEFAULT_APPS[i] ? { ...DEFAULT_APPS[i] } : null);
    }
    return [page0];
  })(),

  dockApps: (() => {
    const saved = localStorage.getItem('dockApps');
    if (saved) return JSON.parse(saved);
    return DEFAULT_DOCK.map(a => ({ ...a }));
  })(),

  widgets: (() => {
    const saved = localStorage.getItem('widgets');
    if (saved) return JSON.parse(saved);
    return [];
  })(),

  wechatUsers: (() => {
    const saved = localStorage.getItem('wechatUsers');
    if (saved) return JSON.parse(saved);
    return DEFAULT_WECHAT_USERS.map(u => ({ ...u, messages: [] }));
  })(),

  activeWechatUserId: null,

  settings: (() => {
    const saved = localStorage.getItem('settings');
    if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    return { ...DEFAULT_SETTINGS };
  })(),

  // 持久化
  save() {
    localStorage.setItem('desktopPages', JSON.stringify(this.desktopPages));
    localStorage.setItem('dockApps', JSON.stringify(this.dockApps));
    localStorage.setItem('widgets', JSON.stringify(this.widgets));
    localStorage.setItem('wechatUsers', JSON.stringify(this.wechatUsers));
    localStorage.setItem('settings', JSON.stringify(this.settings));
  },
});

// ===== 状态栏组件 =====
const StatusBar = {
  name: 'StatusBar',
  template: '#tpl-statusbar',
  setup() {
    const time = ref('');
    function updateTime() {
      const d = new Date();
      time.value =
        d.getHours().toString().padStart(2, '0') + ':' +
        d.getMinutes().toString().padStart(2, '0');
    }
    updateTime();
    setInterval(updateTime, 10000);
    return { time };
  }
};

// ===== 导航栏组件 =====
const NavBar = {
  name: 'NavBar',
  template: '#tpl-navbar',
  props: {
    title: { type: String, default: '' },
    showBack: { type: Boolean, default: false },
  },
  emits: ['back'],
};

// ===== 主 App =====
const app = createApp({
  setup() {
    return { store: AppStore };
  },
  template: `<div></div>`, // index.html 直接写结构，不用这里的 template
});

app.component('StatusBar', StatusBar);
app.component('NavBar', NavBar);
app.component('DesktopView', DesktopView);
app.component('WechatView', WechatView);
app.component('SettingsView', SettingsView);

app.mount('#app');
