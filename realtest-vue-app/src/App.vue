<script setup>
import HelloWorld from './components/HelloWorld.vue';
import WelcomeItem from './components/WelcomeItem.vue';
import TheWelcome from './components/TheWelcome.vue'
</script>

<template>
  <div>
    <h2>관심있는 K-POP 가수?</h2>
    <hr/>
    <ul>
      <CheckboxItem
      v-for="idol in idols"
      :key="idol.id"
      :name="idol.name"
      :checked="idol.checked"/>
    </ul>
  </div>
</template>

<script>
import CheckboxItem from './components/CheckboxItem.vue';
export default {
  name: 'app',
  components: { CheckboxItem },
  data() {
    return {
      idols: [
        {id: 1, name: 'BTS', checked: true},
        {id: 2, name: 'Black Pink', checked: false},
        {id: 3, name: 'EXO', checked: false},
        {id: 4, name: 'ITZY', checked: true},
      ],
    };
  },
};
</script>