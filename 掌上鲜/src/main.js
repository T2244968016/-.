import { createApp } from 'vue'
import 'amfe-flexible';
import './assets/base.css'
import router from './router/index'
import App from './App.vue'  
import store from './store';
import { Toast } from 'vant';
import 'vant/lib/toast/style'
import 'vant/lib/dialog/style'
import { Card } from 'vant';
import './api/mock'
// import { Button } from 'vant';
// import { Icon } from 'vant';

const app = createApp(App) 

app.use(store)
app.use(router)
app.use(Toast)
app.use(Card)
app.mount('#app')
