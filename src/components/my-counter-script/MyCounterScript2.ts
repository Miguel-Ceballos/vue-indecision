import { computed, defineComponent, ref } from 'vue'

export default defineComponent({
  props: {
    initialValue: {
      type: Number,
      required: true,
    }
  },
  setup(props){

    const counter = ref(props.initialValue);
    const squareCounter = computed(() => counter.value * counter.value);

    return {
      counter,
      squareCounter,
    }
  },
});
