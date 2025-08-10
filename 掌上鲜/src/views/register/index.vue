<template>
  <div class="register">
    <Header title="注册" />
    <div class="img">买团</div>
    <van-form @submit="onSubmit">
      <van-cell-group inset>
        <van-field
          v-model="username"
          name="username"
          label="用户名"
          placeholder="用户名"
          :rules="[{ required: true, message: '请填写用户名' }]"
        />
        <van-field
          v-model="password"
          type="password"
          name="password"
          label="密码"
          placeholder="密码"
          :rules="[{ required: true, message: '请填写密码' }]"
        />
      </van-cell-group>
      <div style="margin: 16px">
        <van-button round block type="primary" native-type="submit">
          注册
        </van-button>
      </div>
      <div style="margin: 16px">
        <van-button
          round
          block
          type="primary"
          class="register"
          @click="toLogin"
        >
          登录
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script>
import Header from "@/components/Header.vue";
import { useRouter } from "vue-router";
import { reactive, toRefs } from "vue";
import { showToast } from "vant";
export default {
  components: {
    Header,
  },
  setup() {
    const router = useRouter();

    const onSubmit = (value) => {
      // console.log(value);
      if (localStorage.userInfo) {
        let userInfo = JSON.parse(localStorage.getItem("userInfo"));
        if (userInfo["username"] === value["username"]) {
          showToast("该用户已存在");
          return;
        }
      } else {
        register(value);
      }
    };

    const register = (value) => {
      localStorage.setItem("userInfo", JSON.stringify(value));
      showToast("注册成功");
      router.push("/login");
    };

    const toLogin = () => {
      router.push("/login");
    };

    const data = reactive({
      username: "",
      password: "",
    });
    return {
      ...toRefs(data),
      onSubmit,
      toLogin,
    };
  },
};
</script>


<style lang="less" scoped>
.register {
  .img {
    width: 200px;
    height: 200px;
    background-color: #ffc400;
    font-size: 80px;
    line-height: 200px;
    text-align: center;
    border-radius: 40px;
    margin: 20px auto;
  }
  .register {
    margin-top: 20px;
  }
}

/deep/ .van-button--primary {
  background-color: #ffc400;
  border: #ffc400;
}
</style>