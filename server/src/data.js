const { defaultImg } = require("./secret");

const data = {
  user: {
    name: "SaifAmdad",
    email: "saifamdad@gmail.com",
    password: "123456",
    phone: "01861946479",
    isAdmin: true,
  },
  users: [
    {
      name: "SaifAmdad",
      email: "saifamdad@gmail.com",
      password: "123456",
      phone: "01861946479",
      isAdmin: true,
    },
    {
      name: "Amdad",
      email: "amdad@gmail.com",
      password: "123456",
      phone: "01861946479",
    },
    {
      name: "Banned User",
      email: "banned@gmail.com",
      password: "123456",
      phone: "01861946479",
      isBanned: true,
    },
    {
      name: "Mohammad",
      email: "example@gmail.com",
      password: "123456",
      phone: "01861946479",
    },
    {
      name: "Abdullah",
      email: "example1@gmail.com",
      password: "123456",
      phone: "01861946479",
    },
    {
      name: "Qasim",
      email: "example2@gmail.com",
      password: "123456",
      phone: "01861946479",
    },
  ],
  product: [
    {
      name: "Samsung S25",
      slug: "samsung-s25",
      discription: `
  The Samsung Galaxy S23 features a sleek design with 
  a 6.1-inch Dynamic AMOLED display, delivering stunning 
  visuals with vibrant colors and deep contrasts. Powered by 
  the latest Snapdragon 8 Gen 2 processor, it offers exceptional
   performance and efficiency. The camera system includes a 50MP 
   main sensor, ensuring sharp and detailed photos, while the 12MP 
   ultra-wide and 10MP telephoto lenses enhance versatility. With 5G
    connectivity, long-lasting battery life, and Android 13, the S23 
    offers a premium smartphone experience. Its durable build is complemented
     by an IP68 rating, ensuring resistance to dust and water.
  `,
      price: 1600,
      image: defaultImg,
      quantity: 6,
      sold: 1,
      shiping: 1,
      cetegory: "679bec538b999971f77a72c5",
    },

    {
      name: "Clone PC",
      slug: "Clone-PC",
      discription: `
  The Samsung Galaxy S23 features a sleek design with 
  a 6.1-inch Dynamic AMOLED display, delivering stunning 
  visuals with vibrant colors and deep contrasts. Powered by 
  the latest Snapdragon 8 Gen 2 processor, it offers exceptional
   performance and efficiency. The camera system includes a 50MP 
   main sensor, ensuring sharp and detailed photos, while the 12MP 
   ultra-wide and 10MP telephoto lenses enhance versatility. With 5G
    connectivity, long-lasting battery life, and Android 13, the S23 
    offers a premium smartphone experience. Its durable build is complemented
     by an IP68 rating, ensuring resistance to dust and water.
  `,
      price: 1600,
      image: defaultImg,
      quantity: 6,
      sold: 1,
      shiping: 1,
      cetegory: "679fec6edb0f12733f8a9a3b",
    },
  ],
};

module.exports = data;
