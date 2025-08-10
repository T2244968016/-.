<template>
  <div class="footer">
    <div class="item">
    <router-link to="/home" class="nav" active-class="nav-color">
      <van-icon name="wap-home-o" size="26"/>
      首页
    </router-link>
  </div>
  <div class="item">
    <router-link to="/cart" class="nav"  active-class="nav-color">
      <van-icon name="cart-o" size="26"/>
      购物车
    </router-link>
  </div>
  <div class="item">
    <router-link to="/order" class="nav" active-class="nav-color">
      <van-icon name="bag-o" size="26" />
      订单
    </router-link>
  </div>
  <div class="item">
    <router-link to="/mine" class="nav" active-class="nav-color">
      <van-icon name="contact-o" size="26" />
      我的
    </router-link>
  </div>
  </div>
</template>

<script>


</script>

<style lang="less" scoped>
.footer{
  display: flex;
  background: #fff;
  border-top: 0.5px solid #eee;
  .item{
    flex: 1;
    font-size: 10px;
    align-items: center;
    .nav-color{
      color: #ffc400;
    }
    .nav{
      display: flex;
      flex-flow: column;
      align-items: center;
      
    }
  }
}
</style>