<template>
  <div class="order">
    <Header title="订单" />
    <div class="content">
      <van-tabs>
        <van-tab :title="item" v-for="(item, index) in navData" :key="index">
          <div 
          v-for="(i,index) in store.state.orderListEnd" 
          :key="index"
          v-if="item === '全部' && store.state.orderListEnd.length"
          >
            <van-card
            :num="i.num"
            :price="i.price"
            :title="i.title"
            :thumb="i.pic"
          />
          </div>
          <div v-else>
            <Empty/>
          </div>
        </van-tab>
      </van-tabs>
    </div>
    <Footer />
  </div>
</template>

<script>
import Header from "@/components/Header.vue";
import Footer from "../../components/Footer.vue";
import Empty from "@/components/Empty.vue";
import { useStore } from "vuex";
import { reactive, toRefs } from "vue";
export default {
  components: {
    Footer,
    Header,
    Empty,
  },
  setup() {
    const store = useStore()
    const data = reactive({
      navData: ["全部", "交易完成", "待付款", "待发货", "已发货"],
    });

    return {
      ...toRefs(data),
      store
    };
  },
};
</script>

<style lang="less" scoped>
.order {
  display: flex;
  flex-flow: column;
  height: 100%;
}

.content {
  flex: 1;
  overflow-y: auto;
}
</style>