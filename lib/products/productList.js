// import blueHoodiePng from '@/public/img/blueHoodie.png'
// import blackHoodiePng from '@/public/img/blackHoodie.webp'

export const productList = [
  {
    upperbody: [
      {
        id: 0,
        name: "Blue Hoodie",
        price: 125,
        img: "/img/blueHoodie2.png",
        glb: [
          { size: "S", glbURL: "/3D/hoodies/blueHoodieS.glb" },
          { size: "M", glbURL: "/3D/hoodies/blueHoodieM.glb" },
          { size: "L", glbURL: "/3D/hoodies/blueHoodieL.glb" },
        ],
      },
      {
        id: 1,
        name: "Black Hoodie",
        price: 125,
        img: "/img/blackHoodie2.png",
        glb: [
          { size: "XS", glbURL: "/3D/hoodies/blackHoodieXS.glb" },
          { size: "S", glbURL: "/3D/hoodies/blackHoodieS.glb" },
          { size: "M", glbURL: "/3D/hoodies/blackHoodieM.glb" },
          { size: "L", glbURL: "/3D/hoodies/blackHoodieL.glb" },
          { size: "XL", glbURL: "/3D/hoodies/blackHoodieXL.glb" },
          { size: "XXL", glbURL: "/3D/hoodies/blackHoodieXXL.glb" },
        ],
      },
      {
        id: 2,
        name: "White T-Shirt",
        price: 60,
        img: "/img/tee2-pic.png",
        glb: [
          { size: "XS", glbURL: "/3D/tees/teeXS.glb" },
          { size: "S", glbURL: "/3D/tees/teeS.glb" },
          { size: "M", glbURL: "/3D/tees/teeM.glb" },
          { size: "L", glbURL: "/3D/tees/teeL.glb" },
          { size: "XL", glbURL: "/3D/tees/teeXL.glb" },
          { size: "XXL", glbURL: "/3D/tees/teeXXL.glb" },
        ],
      },
    ],
    lowerBody: [
      {
        id: 3,
        name: "White Pants",
        price: 125,
        img: "/img/pant.png",
        glb: [
          { size: "S", glbURL: "/3D/pants/pants_S.glb" },
          { size: "M", glbURL: "/3D/pants/pants_M.glb" },
          { size: "L", glbURL: "/3D/pants/pants_L.glb" },
        ],
      },
    ],
  },
];
