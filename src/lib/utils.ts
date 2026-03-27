// Kurs konversi USD ke IDR (approximate)
const USD_TO_IDR = 15_500;

/**
 * Konversi harga USD dari API ke IDR dan format sebagai string Rupiah
 */
export function formatRupiah(usdPrice: number): string {
  const idrPrice = Math.round(usdPrice * USD_TO_IDR);
  return `Rp ${idrPrice.toLocaleString("id-ID")}`;
}

/**
 * Terjemahan kategori produk dari Inggris ke Indonesia
 */
const categoryMap: Record<string, string> = {
  beauty: "Kecantikan",
  fragrances: "Parfum",
  furniture: "Furnitur",
  groceries: "Sembako",
  "home-decoration": "Dekorasi Rumah",
  "kitchen-accessories": "Aksesoris Dapur",
  laptops: "Laptop",
  "mens-shirts": "Kemeja Pria",
  "mens-shoes": "Sepatu Pria",
  "mens-watches": "Jam Tangan Pria",
  "mobile-accessories": "Aksesoris HP",
  motorcycle: "Motor",
  "skin-care": "Perawatan Kulit",
  smartphones: "Smartphone",
  "sports-accessories": "Aksesoris Olahraga",
  sunglasses: "Kacamata Hitam",
  tablets: "Tablet",
  tops: "Atasan",
  "vehicle": "Kendaraan",
  "womens-bags": "Tas Wanita",
  "womens-dresses": "Gaun Wanita",
  "womens-jewellery": "Perhiasan Wanita",
  "womens-shoes": "Sepatu Wanita",
  "womens-watches": "Jam Tangan Wanita",
};

export function translateCategory(category: string): string {
  return categoryMap[category.toLowerCase()] || category;
}

/**
 * Terjemahan nama produk umum dari Inggris ke Indonesia
 */
const productNameMap: Record<string, string> = {
  // beauty
  "Essence Mascara Lash Princess": "Maskara Essence Lash Princess",
  "Eyeshadow Palette with Mirror": "Palet Eyeshadow dengan Cermin",
  "Powder Canister": "Tabung Bedak",
  "Red Lipstick": "Lipstik Merah",
  "Red Nail Polish": "Kutek Merah",
  // fragrances
  "Calvin Klein CK One": "Calvin Klein CK One",
  "Chanel Coco Noir Eau De": "Chanel Coco Noir Eau De",
  "Dior J'adore": "Dior J'adore",
  "Dolce Shine Eau de": "Dolce Shine Eau de",
  "Gucci Bloom Eau de": "Gucci Bloom Eau de",
  // furniture
  "Annibale Colombo Bed": "Tempat Tidur Annibale Colombo",
  "Annibale Colombo Sofa": "Sofa Annibale Colombo",
  "Bedside Table African Cherry": "Meja Samping Kayu Cherry Afrika",
  "Knoll Saarinen Executive Conference Chair": "Kursi Konferensi Knoll Saarinen",
  "Wooden Bathroom Sink With Mirror": "Wastafel Kayu dengan Cermin",
  // groceries
  "Apple": "Apel",
  "Beef Steak": "Steak Sapi",
  "Cat Food": "Makanan Kucing",
  "Chicken Meat": "Daging Ayam",
  "Cooking Oil": "Minyak Goreng",
  "Cucumber": "Timun",
  "Dog Food": "Makanan Anjing",
  "Eggs": "Telur",
  "Fish Steak": "Steak Ikan",
  "Green Bell Pepper": "Paprika Hijau",
  "Green Chili Pepper": "Cabai Hijau",
  "Honey Jar": "Toples Madu",
  "Ice Cream": "Es Krim",
  "Juice": "Jus",
  "Kiwi": "Kiwi",
  "Lemon": "Lemon",
  "Milk": "Susu",
  "Mulberry": "Mulberry",
  "Nescafe": "Nescafe",
  "Potato": "Kentang",
  "Rice": "Beras",
  "Strawberry": "Stroberi",
  "Tomato": "Tomat",
  "Watermelon": "Semangka",
  // laptops
  "Apple MacBook Pro 14 Inch Space Grey": "Apple MacBook Pro 14 Inci Abu-abu",
  "Asus Zenbook Pro Dual Screen Laptop": "Laptop Asus Zenbook Pro Layar Ganda",
  "Huawei Matebook X Pro": "Huawei Matebook X Pro",
  "Lenovo Yoga 920": "Lenovo Yoga 920",
  "New DELL XPS 13 9300 Intel Core i7-10": "DELL XPS 13 9300 Intel Core i7-10",
  // smartphones
  "iPhone 5s": "iPhone 5s",
  "iPhone 6": "iPhone 6",
  "iPhone X": "iPhone X",
  "iPhone 13 Pro": "iPhone 13 Pro",
  "Oppo A57": "Oppo A57",
  "Oppo F19 Pro Plus": "Oppo F19 Pro Plus",
  "Samsung Galaxy S7": "Samsung Galaxy S7",
  "Samsung Galaxy S8": "Samsung Galaxy S8",
  "Samsung Galaxy S10": "Samsung Galaxy S10",
  "Samsung Universe 9": "Samsung Universe 9",
  "Vivo S1": "Vivo S1",
  "Vivo V9": "Vivo V9",
  "Vivo X21": "Vivo X21",
};

export function translateProductName(name: string): string {
  // Cek exact match dulu
  if (productNameMap[name]) return productNameMap[name];
  // Cek partial match
  for (const [en, id] of Object.entries(productNameMap)) {
    if (name.includes(en)) return name.replace(en, id);
  }
  return name;
}
