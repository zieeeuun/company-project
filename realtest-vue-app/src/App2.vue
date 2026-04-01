<template>
  <div>
    <h2>가고싶은 관광지?</h2>
    <hr />
    <ul>
      <CheckboxItem2 v-for="idol in idols" :key="idol.id" :idol="idol" />
    </ul>
  </div>
</template>

<script>
import CheckboxItem2 from './components/CheckboxItem2.vue';
export default {
  name: 'app',
  components: { CheckboxItem2 },
  data() {
    return {
      idols: [
        { id: 1, name: 'japan', checked: false },
        { id: 2, name: 'USA', checked: true },
        { id: 3, name: 'italia', checked: true },
        { id: 4, name: 'rome', checked: false },
      ],
    };
  },
};
</script>
