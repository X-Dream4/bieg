const DEFAULT_APPS = [
  { id: 'app-wechat',   type: 'app', name: '微信',   icon: 'W', color: '#07c160', appKey: 'wechat' },
  { id: 'app-settings', type: 'app', name: '设置',   icon: 'S', color: '#636366', appKey: 'settings' },
  { id: 'app-camera',   type: 'app', name: '相机',   icon: 'C', color: '#1c1c1e', appKey: 'camera' },
  { id: 'app-gallery',  type: 'app', name: '相册',   icon: 'G', color: '#ff9500', appKey: 'gallery' },
  { id: 'app-browser',  type: 'app', name: '浏览器', icon: 'B', color: '#0076ff', appKey: 'browser' },
  { id: 'app-music',    type: 'app', name: '音乐',   icon: 'M', color: '#ff2d55', appKey: 'music' },
  { id: 'app-clock',    type: 'app', name: '时钟',   icon: 'T', color: '#ff9500', appKey: 'clock' },
  { id: 'app-notes',    type: 'app', name: '备忘录', icon: 'N', color: '#ffd60a', appKey: 'notes' },
  { id: 'app-files',    type: 'app', name: '文件',   icon: 'F', color: '#0076ff', appKey: 'files' },
  { id: 'app-store',    type: 'app', name: '应用市场',icon: 'A', color: '#00c6a2', appKey: 'store' },
  { id: 'app-phone',    type: 'app', name: '电话',   icon: 'P', color: '#34c759', appKey: 'phone' },
  { id: 'app-contacts', type: 'app', name: '联系人', icon: 'U', color: '#5856d6', appKey: 'contacts' },
];

const DEFAULT_DOCK = [
  { id: 'dock-phone',   type: 'app', name: '电话',   icon: 'P', color: '#34c759', appKey: 'phone' },
  { id: 'dock-wechat',  type: 'app', name: '微信',   icon: 'W', color: '#07c160', appKey: 'wechat' },
  { id: 'dock-browser', type: 'app', name: '浏览器', icon: 'B', color: '#0076ff', appKey: 'browser' },
  { id: 'dock-camera',  type: 'app', name: '相机',   icon: 'C', color: '#1c1c1e', appKey: 'camera' },
];

const DEFAULT_WIDGETS = [];

const DEFAULT_SETTINGS = {
  apiProvider: 'deepseek',
  apiKey: '',
  apiBaseUrl: 'https://api.deepseek.com',
  wallpaper: 'gradient-1',
  userName: '我',
  userAvatar: '',
};

const DEFAULT_WECHAT_USERS = [
  {
    id: 'user-001',
    name: 'AI 助手',
    avatarColor: '#00c6a2',
    systemPrompt: '你是一个友善、聪明的 AI 助手，用自然轻松的语气和用户聊天。',
    messages: [],
    unread: 0,
  },
  {
    id: 'user-002',
    name: '林小晴',
    avatarColor: '#ff6b9d',
    systemPrompt: '你扮演一个叫林小晴的女生，性格活泼开朗，喜欢聊日常生活，说话带点俏皮，偶尔用颜文字，不要说自己是AI。',
    messages: [],
    unread: 0,
  },
  {
    id: 'user-003',
    name: '苏哲',
    avatarColor: '#5856d6',
    systemPrompt: '你扮演一个叫苏哲的男生，性格沉稳理性，喜欢讨论技术和哲学，说话简洁直接，不要说自己是AI。',
    messages: [],
    unread: 0,
  },
];
