export const CONTACT = {
  brandName: 'Natrulir',
  whatsappNumber: '9384121404',
  whatsappUrl:
    'https://wa.me/919384121404?text=Hello%20Natrulir%20Microgreens%2C%20I%20would%20like%20to%20enquire%20about%20your%20products.',
  whatsappCategoryUrl: (categoryName) =>
    `https://wa.me/919384121404?text=${encodeURIComponent(
      `Hello Natrulir Microgreens, I would like to know more about ${categoryName}.`
    )}`,
  email: 'natrulirmicrogreens@gmail.com',
  emailUrl: 'mailto:natrulirmicrogreens@gmail.com',
  instagramId: 'natrulir_microgreens',
  instagramUrl: 'https://www.instagram.com/natrulir_microgreens/',
  youtubeUrl: 'https://youtube.com/@natrulir_microgreens?si=S2IwR80pNtiKHUlE'
};
