import { create } from "zustand";

export const useOnboarding = create((set) => ({
  step: 0,
  imageFile: null,
  imageUrl: "",
  heightCm: "",
  products: false,
  glbPath: "/3D/hoodies/blackHoodieL.glb",
  pantsGlb: "/3D/pants/pants_L.glb",
  sizesToRender: [],
  upperCloth: true,
  menuOn: false,
  size: false,
  cart: false,
  animateGlb: false,
  /* setters ----------------------------------------------------------- */
  setImage: (file, url) => set({ imageFile: file, imageUrl: url }),
  setHeight: (heightCm) => set({ heightCm }),
  next: () => set((s) => ({ step: s.step + 1 })),
  back: () => set((s) => ({ step: s.step - 1 })),
  reset: () =>
    set({
      step: 0,
      imageFile: null,
      imageUrl: "",
      heightCm: "",
    }),
  toggleProducts: () => set((state) => ({ products: !state.products })),
  setPath: (path) => set({ glbPath: path }),
  setPants: (path) => set({ pantsGlb: path }),
  setRender: (sizesArray) => set({sizesToRender: sizesArray}),
  setUpperCloth:  () => set((state) => ({upperCloth: !state.upperCloth})),
  toggleMenu: () => set((state) => ({ menuOn: !state.menuOn })),
  toggleSize: () => set((state) => ({ size: !state.size })),
  toggleCart: () => set((s) => ({ cart: !s.cart })),
  setAnimate: () => set({ animateGlb: true }),
}));
