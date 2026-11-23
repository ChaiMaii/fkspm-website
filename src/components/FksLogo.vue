<template>
  <svg
    class="fks-logo"
    :style="{ width: size + 'px', height: size + 'px' }"
    viewBox="0 0 280 268"
    fill="none"
    aria-hidden="true"
  >
    <polygon
      class="fks-pentagon"
      points="140,26 254,109 210,242 70,242 26,109"
      fill="#ffaff3"
      stroke="#151515"
      stroke-width="18"
      stroke-linejoin="miter"
    />
    <g
      class="fks-letters"
      stroke="#151515"
      stroke-width="12"
      stroke-linecap="round"
      stroke-linejoin="round"
      fill="none"
    >
      <path d="M 134 114 C 122 105 112 112 112 128 L 112 178" />
      <path d="M 98 140 L 128 140" />
      <path
        d="M 176 138 C 169 129 148 130 146 142 C 144 154 176 152 176 166 C 176 179 152 182 144 172"
      />
    </g>
  </svg>
</template>

<script setup>
defineProps({
  size: {
    type: Number,
    default: 36,
  },
})
</script>
