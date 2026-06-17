import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    immer((set) => ({
      num: 0,

      increment: () =>
        set((state) => {
          if (state.num < 15) state.num += 1
        }),

      decrement: () =>
        set((state) => {
          if (state.num > 0) state.num -= 1
        }),

      incrementByFive: () =>
        set((state) => {
          state.num = state.num + 5 > 15 ? 15 : state.num + 5
        }),

      decrementByFive: () =>
        set((state) => {
          state.num = state.num - 5 < 0 ? 0 : state.num - 5
        }),
    })),
    {
      name: 'counter-storage',
    }
  )
)

export default useStore