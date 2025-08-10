import { createStore, Store } from "vuex";

export const store = createStore({
  state: () => ({
    counter: 22,
  }),
  mutations: {
    increment(state: { counter: number }) {
      state.counter++;
    },
  }, 
  actions: {
    // methods but they dont change the state directly. dispatching an actions. 
    // if we need async operations then needs to be actons. like dispatch our actions. 
    increment(context: any) {
      context.commit("increment");
    },
  },
  getters: {
    doubleCounter(state: { counter: number }) {
      return state.counter * 2;
    },
  },
});

export type VuexStore = Store<any>; // Define a type for your store
