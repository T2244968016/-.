<template>
   <Header title="账号管理"/>
  <div>
   <van-field v-model="username" label="昵称" placeholder="请输入昵称" />
      <van-field v-model="sign" label="个性签名" placeholder="请输入个性签名" disabled/>
         <van-field v-model="password" label="密码" placeholder="请输入密码" />
  </div>
  <div class="save-btn">
    <van-button round block type="primary" @click="save">
      保存
    </van-button>
  </div>
  <div class="save-btn">
    <van-button round block type="primary" @click="Loginout">
      退出登录
    </van-button>
  </div>
</template>

<script>
import Header from '@/components/Header.vue';
import { showToast } from 'vant';
import { reactive,toRefs } from 'vue';
import { useRouter } from 'vue-router';
export default{
  components:{
    Header
  },
  setup(){
    const data = reactive({
      username:'',
      sign:'热爱美食',
      password:''
    })
    const router = useRouter()

    const Loginout = () => {
      localStorage.removeItem('isLogin')
      router.push('/login')
      showToast('退出成功')  
    }

    const save = () => {
      if(data.username && data.password){
        let userInfo = JSON.parse(localStorage.userInfo)
        let newUserInfo = {
          username:data.username || userInfo.username,
          password:data.password || userInfo.password
        }
        localStorage.setItem('userInfo',JSON.stringify(newUserInfo))
        showToast('修改成功')
        router.push('/mine')
      }else{
        showToast('请输入内容')
      }
    }

    return {
      Loginout,
      save,
      ...toRefs(data)
    }
  }
}
</script>

<style lang="less" scoped>
  /deep/ .van-button--primary {
  background-color: #ffc400;
  border-color: #ffc400;
}
.save-btn {
  width: 80%;
  margin: 20px auto;
}
</style>