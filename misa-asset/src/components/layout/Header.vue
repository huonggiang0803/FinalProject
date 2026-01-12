<template>
  <header class="app-header">
    <!-- Left -->
    <div class="header-left">
      <div class="app-title">Danh sách tài sản</div>
    </div>

    <!-- Right -->
    <div class="header-right display align-items">
      <div class="year-group display align-items">
        <div class="lable-title">Sở tài chính</div>
        <BaseSelect v-model="year" label="Năm" :min="2020" :max="2030" />
      </div>

      <div class="icon-group display align-items">
        <div class="icon icon-notification"></div>
        <div class="icon icon-apps"></div>
        <div class="icon icon-help"></div>
        <div class="profile-wrapper display align-items">
          <div class="icon icon-profile"></div>
          <div class="icon icon-arrow-down"></div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";
import BaseSelect from "../base/MSelect.vue";
const year = ref(2021);
</script>

<style scoped>
.app-header {
  height: 44px;
  background-color: #ffffff;
  border-bottom: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: 20px;
}

.app-title {
  font-size: 13px;
  font-weight: 700;
}
.icon-notification {
  mask-position: -328px -107px;
  border: 1px solid #000000;
}
.icon-apps {
  mask-position: -196px -20px;
  border: 1px solid #000000;
}
.icon-help {
  mask-position: -64px -66px;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  border: 1px solid #000000;
  overflow: hidden;
}
.icon-profile {
  mask-position: -20px -22px;
  border-radius: 50%;
  border: 1px solid #000000;
  width: 20px;
  height: 20px;
  overflow: hidden;
}
/* Khoảng cách giữa select và icon */
.header-right {
  display: flex;
  align-items: center;
  gap: 27px;
  margin-right: 23px;
}
/* khoảng cách giữa label và select */
.year-group {
  display: flex;
  align-items: center;
  gap: 26px;
}
/* khoảng cách giữa các icon */
.icon-group {
  display: flex;
  align-items: center;
  gap: 20px;
}
.lable-title {
  font-size: 13px;
  font-weight: 500;
  color: #001031;
}
.profile-wrapper{
  gap: 8px;
}
.icon-arrow-down{
  mask-position: -72px -338px;
  width: 7px;
  height: 5px;
  min-width: 7px;
}
</style>
