// Generate product image paths
function shoeImages(folder, design, originalColor, originalUrl, colors) {
  const images = {
    [originalColor]: originalUrl
  }

  colors.forEach((color) => {
    images[color] =
      `/images/products/${folder}/${design}-${color}.png`
  })

  return images
}

// Homepage promotional banners
export const BANNERS = {
  banner1: "https://i.pinimg.com/1200x/78/b8/58/78b8584c9c9b7604326a91049c169d80.jpg",
  banner2: "https://i.pinimg.com/1200x/e2/66/81/e266812cdc3f3e8ea86cdcee9a79da51.jpg",
  banner3: "https://i.pinimg.com/736x/f9/a3/82/f9a3827d4340e212b90456507dafa6ce.jpg"
}


// Category cover images
export const CATEGORY_IMAGES = {
  men: "https://i.pinimg.com/736x/7d/b3/a4/7db3a4ed3c1315110e6285556f806547.jpg",
  women: "https://i.pinimg.com/736x/55/8d/e9/558de95f11c546f4a7d3c84ddceebec5.jpg",
  boys: "https://i.pinimg.com/1200x/ca/70/0b/ca700b4e1592ef993f83f36337e89092.jpg",
  girls: "https://i.pinimg.com/736x/5e/b4/d4/5eb4d471101857e2549a64c3b04b44ae.jpg"
}

// Men's footwear
export const MEN_IMAGES = {
  sneakers: [
    shoeImages(
      "men",
      "sneaker-01",
      "black",
      "https://i.pinimg.com/1200x/6f/6f/6b/6f6f6ba14f3e1b1c90d53b5f82d925af.jpg",
      ["brown", "green", "grey"]
    ),

    shoeImages(
      "men",
      "sneaker-02",
      "white",
      "https://i.pinimg.com/1200x/1c/5f/f8/1c5ff8f220beb0b345ee7a809ca173af.jpg",
      ["black","blue"]
    ),

    shoeImages(
      "men",
      "sneaker-03",
      "brown",
      "https://i.pinimg.com/736x/b5/29/71/b5297106a383632cd6174c8aa3883336.jpg",
      ["black", "grey"]
    ),

    shoeImages(
      "men",
      "sneaker-04",
      "crimson-red",
      "https://i.pinimg.com/736x/30/72/17/30721794ee1de2297c3df420ee3fbf57.jpg",
      ["deep-eggplant", "sunflower-yellow", "vanilla-cream", "camel-tan"]
    )

  ],

  formal: [

    shoeImages(
      "men",
      "formal-01",
      "chocolate-brown",
      "https://i.pinimg.com/736x/0c/12/93/0c12936784f540148bea783d205ad1fe.jpg",
      ["two-tone-black-chestnut-brown", "black"]
    ),

    shoeImages(
      "men",
      "formal-02",
      "espresso-brown",
      "https://i.pinimg.com/736x/26/ad/c1/26adc10e74979e633895f32679f49155.jpg",
      ["black", "warm-sand-beige"]
    ),

    shoeImages(
      "men",
      "formal-03",
      "brown",
      "https://i.pinimg.com/1200x/c0/d4/f9/c0d4f96d339c97bc039033ae1720ba50.jpg",
      ["espresso-brown", "slate-grey", "black"]
    ),

    shoeImages(
      "men",
      "formal-04",
      "black",
      "https://i.pinimg.com/1200x/da/2a/0c/da2a0cb6a12ecf7bddb448fb4acd8923.jpg",
      ["black-chestnut-brown"]
    )
  ],

  sports: [
    shoeImages(
      "men",
      "sports-01",
      "black-hot-pink",
      "https://i.pinimg.com/736x/9a/c3/33/9ac333b47bea185ceca3d322dbe9cb00.jpg",
      ["navy-blue", "black-lime"]
    ),

    shoeImages(
      "men",
      "sports-02",
      "black-coral",
      "https://i.pinimg.com/736x/3e/a5/52/3ea552d05a6690f1885ff6c742a7702f.jpg",
      ["black-gold", "black-lime", "black-ice-blue"]
    )

  ],

  slippers: [

    shoeImages(
      "men",
      "slipper-01",
      "brown",
      "https://i.pinimg.com/1200x/a0/7b/94/a07b94870477ebf61c567e997adf9854.jpg",
      ["black", "beige"]
    ),

    shoeImages(
      "men",
      "slipper-02",
      "taupe",
      "https://i.pinimg.com/1200x/47/0e/fb/470efb4a44f5c89585a881e42657a978.jpg",
      ["black", "olive-green"]
    ),

    shoeImages(
      "men",
      "slipper-03",
      "tan",
      "https://cms.sriyanidresspoint.lk/storage/product/front/mens-casual-slippers-020206300779.jpg",
      ["dark-brown", "navy-blue"]
    ),

    shoeImages(
      "men",
      "slipper-04",
      "white-sage",
      "https://www.campusshoes.com/cdn/shop/files/SL-479_SL-479_WHT-FRSTYGRN_01.webp?v=1787313980",
      ["navy-sage"]
    )
  ],

  sandals: [
    shoeImages(
      "men",
      "sandal-01",
      "brown",
      "https://i.pinimg.com/1200x/f8/33/35/f83335dc410efdbe1c84e160524598ac.jpg",
      ["black"]
    ),

    shoeImages(
      "men",
      "sandal-02",
      "tan",
      "https://i.pinimg.com/736x/7f/20/d9/7f20d9260e7a07b490f4b157d785904a.jpg",
      ["ivory", "dark-brown"]
    ),

    shoeImages(
      "men",
      "sandal-03",
      "brown",
      "https://i.pinimg.com/736x/63/ac/8b/63ac8b5d21f3a9ab049f85d3a03e8397.jpg",
      ["green", "blue"]
    )

  ],

  boots: [
    shoeImages(
      "men",
      "boots-01",
      "black",
      "https://i.pinimg.com/736x/f0/6f/a4/f06fa416b58930341e314ea288010e6e.jpg",
      ["burgundy", "brown"]
    ),

    shoeImages(
      "men",
      "boots-02",
      "dark-brown",
      "https://i.pinimg.com/736x/ca/44/3c/ca443cd6e562355541f76118022e3048.jpg",
      ["black", "tan"]
    )

  ],

  loafers: [

    shoeImages(
      "men",
      "loafer-01",
      "black",
      "https://i.pinimg.com/736x/24/e1/b1/24e1b1bdb946873575b547e5d25438d0.jpg",
      ["brown", "grey"]
    )

  ]

}


// Promotional images
export const PROMOTIONS = {
  newArrivals: "https://i.pinimg.com/736x/fc/b2/a0/fcb2a0c9e5648d67dd55348bbf59cfd9.jpg",
  summerSale: "https://i.pinimg.com/736x/7c/21/f9/7c21f9ce8d6bf5ad11035e02b5802360.jpg",
  specialOffers: "https://i.pinimg.com/736x/2a/c6/66/2ac6669abef2df8906ae97f552bf2707.jpg",
  bestSellers: "https://i.pinimg.com/1200x/51/95/1d/51951d87d906fcd20f2d2c74857b3d14.jpg"
}