<template>
  <div class="base-select">
    <span class="label">{{ label }}</span>

    <span class="value">{{ modelValue }}</span>

    <div class="arrow-group">
      <div class="icon-select arrow-up" @click.stop="increase"></div>
      <div class="icon-select arrow-down" @click.stop="decrease"></div>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  modelValue: Number,
  label: String,
  min: Number,
  max: Number,
});

const emit = defineEmits(["update:modelValue"]);

const increase = () => {
  const v = props.modelValue + 1;
  if (props.max !== undefined && v > props.max) return;
  emit("update:modelValue", v);
};

const decrease = () => {
  const v = props.modelValue - 1;
  if (props.min !== undefined && v < props.min) return;
  emit("update:modelValue", v);
};
</script>
<style scoped>
.base-select {
  padding: 9px 8px 7px 12px;
  background-color: rgba(26, 164, 200, 0.2);
  border-radius: 3px;
  height: 30px;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
}

.arrow-group {
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-left: 6px;
  gap: 2px;
}
.icon-select {
  width: 7px;
  height: 5px;
  min-width: 7px;
  background-color: #001031;
  mask-image: url("../../assets/icons/qlts-icon.svg");
  mask-repeat: no-repeat;
}
.arrow-up {
  mask-position: -28px -338px;
}
.arrow-down {
  mask-position: -72px -338px;
}
.lable {
  font-size: 13px;
}
.value {
  font-size: 13px;
  font-weight: 700;
}
</style>
