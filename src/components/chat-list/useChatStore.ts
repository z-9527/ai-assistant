// https://aliyuque.antfin.com/chenjiafeng.cjf/utv4x2/sdvm83ego2rbq7tc/edit#colMI
import { create } from "zustand";

interface useChatState {
  connectLoading: boolean;
  createLoading: boolean;
  abortController: AbortController | null;
  setChatStore: (obj: any) => void;
}

const useChatStore: any = create<useChatState>((set, get) => ({
  connectLoading: false,
  createLoading: false,
  abortController: null,
  setChatStore: (obj: any) => set({ ...obj }),
  stopChat: () => {
    const { abortController } = get();
    abortController?.abort();
    set({
      connectLoading: false,
      createLoading: false,
    });
  },
}));

export { useChatStore };
