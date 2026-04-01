<template>
  <div style="border: solid 1x gray; padding: 5px">
    name: <input type="text" v-model="name" />
    <button @click="$emit('nameChanged', { name })">event emit!</button>
  </div>
</template>

<script>
export default {
  name: 'InputName',
  emits: {
    nameChanged: (e) => {
      return e.name && typeof e.name === 'string' && e.name.trim().length >= 3
        ? true
        : false;
    },
  },
  data() {
    return {
      name: '',
    };
  },
};
</script>
