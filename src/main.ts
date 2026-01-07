import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

const app = createApp(App)


app.use(router).mount('#app')