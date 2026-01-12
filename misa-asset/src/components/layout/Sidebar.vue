<template>
  <aside class="sidebar">
    <div class="logo-container display align-items">
      <div class="icon-home-circle"></div>
      <div class="logo-text">MISA QLTS</div>
    </div>

    <div class="sidebar-menu">
      <div class="sidebar-item display align-items">
        <div class="icon-wrapper">
          <div class="icon icon-monitor"></div>
        </div>
        <div class="menu-text">Tổng quan</div>
      </div>

      <div class="sidebar-item display align-items">
        <div class="icon-wrapper">
          <div class="color-icon">
            <div class="icon icon-asset"></div>
          </div>
        </div>
        <div class="menu-text">Tài sản</div>
        <div class="icon icon-chevron"></div>
      </div>

      <div class="sidebar-item display align-items">
        <div class="icon-wrapper">
          <div class="icon icon-road"></div>
        </div>
        <div class="menu-text">Tài sản HT-ĐB</div>
        <div class="icon icon-chevron"></div>
      </div>

      <div class="sidebar-item display align-items">
        <div class="icon-wrapper">
          <div class="icon icon-paint"></div>
        </div>
        <div class="menu-text">Công cụ dụng cụ</div>
        <div class="icon icon-chevron"></div>
      </div>

      <div class="sidebar-item display align-items">
        <div class="icon-wrapper">
          <div class="icon icon-category"></div>
        </div>
        <div class="menu-text">Danh mục</div>
      </div>

      <div class="sidebar-item display align-items">
        <div class="icon-wrapper">
          <div class="icon icon-search"></div>
        </div>
        <div class="menu-text">Tra cứu</div>
        <div class="icon icon-chevron"></div>
      </div>

      <div class="sidebar-item display align-items">
        <div class="icon-wrapper">
          <div class="icon icon-report"></div>
        </div>
        <div class="menu-text">Báo cáo</div>
        <div class="icon icon-chevron"></div>
      </div>
    </div>
    <div class="sidebar-footer">
      <div class="toggle-button">
        <div class="icon icon-chevron-left"></div>
      </div>
    </div>
  </aside>
</template>
<style scoped>
/* Sidebar styles */
.sidebar {
  width: 210px;
  height: 100vh;
  box-shadow: inset 0 3px 6px rgba(0, 0, 0, 0.16);
  background-color: #1c3048;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.logo-container {
  gap: 15px;
  height: 50px;
  padding: 10px 0px 3px 15px;
}
.logo-text {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #ffffff;
}
.icon-home-circle {
  background-image: url("../../assets/icons/qlts-icon.svg");
  background-repeat: no-repeat;
  background-position: -20px -680px;
  width: 36px;
  height: 36px;
}
.icon-wrapper {
  width: 44px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}
/* Sidebar menu */
.icon-monitor {
  mask-position: -21px -153px;
  width: 20px;
  height: 20px;
  border-radius: 4px;
  overflow: hidden;
  box-sizing: border-box;
  background-color: #c5ccd5;
}
.menu-text {
  font-size: 13px;
  color: #c5ccd5;
}
.sidebar-menu {
  margin-top: 25px;
  display: flex;
  flex-direction: column;
  flex: 1;                  
  overflow-y: auto;
}
.sidebar-item {
  gap: 12px;
  padding: 8px 0px 12px 11px;
  cursor: pointer;
  color: #ffffff;
}
.color-icon {
  background-color: #1aa4c8;
  border-radius: 6px;
  width: 44px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.icon-asset {
  mask-position: -65px -197px;
  background-color: #ffffff;
}
.icon-road {
  mask-position: -110px -153px;
  width: 20px;
  height: 20px;
  background-color: #c5ccd5;
}
.icon-paint {
  mask-position: -153px -153px;
  background-color: #c5ccd5;
}
.icon-category {
  mask-position: -197px -155px;
  background-color: #c5ccd5;
}
.icon-search {
  mask-position: -241px -153px;
  background-color: #c5ccd5;
}
.icon-report {
  mask-position: -329px -153px;
  background-color: #c5ccd5;
}
.icon-chevron {
  mask-position: -158px -293px;
  width: 11px;
  height: 7px;
  background-color: #c5ccd5;
  margin-left: auto;
  margin-right: 8px;
}
/* Sidebar footer */
.sidebar-footer {
  margin-top: auto;        
  padding: 10px 4px 10px 11px; 
  display: flex;
  justify-content: flex-end; 
  border-top: 3px solid rgba(243, 237, 237, 0.1);
}
.toggle-button {
  width: 24px;
  height: 24px;
  border: 1px solid #afb9c3;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  margin-right: 10px;
}
.icon-chevron-left {
  mask-position: -197px -246px;
  width: 7px;
  height: 11px;
  background-color: white;
}
</style>
