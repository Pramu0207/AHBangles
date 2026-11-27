// Seed data for AHBangles - Specialized in Kundan Bangles & Thread Bangles
const initialCategories = [
  {
    id: "kundan",
    name: "Kundan Bangles",
    icon: "Flame",
    description: "Royal Jadau, Meenakari, and uncut Kundan karas with radiant stones and pearls.",
    count: 15,
    image: "/assets/ruby_black_set.jpg"
  },
  {
    id: "thread",
    name: "Thread Bangles",
    icon: "Palette",
    description: "Handcrafted vibrant silk thread bangles customized to match any saree or lehenga.",
    count: 18,
    image: "/assets/silk_thumb.jpg"
  }
];

const initialProducts = [
  {
    id: "AHB-101",
    name: "Ruby Kundan Velvet Designer Bangle Set",
    category: "Kundan Bangles",
    categoryId: "kundan",
    price: 399,
    originalPrice: 799,
    discount: 50,
    rating: 4.9,
    reviewsCount: 48,
    image: "/assets/ruby_black_set.jpg",
    additionalImages: [
      "/assets/ruby_black_set.jpg"
    ],
    sizes: ["2.2", "2.4", "2.6", "2.8"],
    colors: ["Black & Ruby", "Emerald Green", "Maroon & Gold"],
    stock: 18,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    tag: "Single Set ₹399",
    description: "Handcrafted single bangle set featuring premium black velvet lined bangles accented with hand-set ruby-toned faceted marquise stones, shimmering kundan florets, and delicate golden bead borders. Crafted by Sindhu Arun for exquisite festive and reception elegance.",
    specifications: {
      "Material": "Velvet base, brass frame, faceted ruby glass stones, kundan work",
      "Finish": "Antique Gold Plated with Deep Black Velvet",
      "Set Contains": "1 Pair (2 Broad Kada Bangles + 4 Thin Velvet Bangles)",
      "Occasion": "Festive, Wedding Guest, Cocktail Party, Sangeet",
      "Care Instructions": "Keep away from water, perfumes, and direct heat. Store in airtight pouch."
    }
  },
  {
    id: "AHB-102",
    name: "Royal Blue & Kundan Bridal Chooda Set",
    category: "Kundan Bangles",
    categoryId: "kundan",
    price: 850,
    originalPrice: 1699,
    discount: 50,
    rating: 5.0,
    reviewsCount: 64,
    image: "/assets/royal_blue_bridal_set.jpg",
    additionalImages: [
      "/assets/royal_blue_bridal_set.jpg"
    ],
    sizes: ["2.4", "2.6", "2.8", "2.10"],
    colors: ["Royal Blue", "Rani Pink", "Deep Maroon", "Emerald Green"],
    stock: 12,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: true,
    tag: "Bridal Favorite ₹850",
    description: "Grand bridal chooda set featuring radiant faceted royal blue crystal glass bangles, flanked by intricately carved golden floral kundan kada bangles with diamond spacers. Designed to make the Indian bride feel like royalty on her special day.",
    specifications: {
      "Material": "High-grade crystal glass, brass alloy, uncut Kundan stones, zircon crystals",
      "Finish": "24K Micro Matte Gold Polish",
      "Set Contains": "Full Chooda Set (approx. 26 bangles including kadas and spacers)",
      "Occasion": "Bridal, Wedding, Reception, Karwa Chauth",
      "Care Instructions": "Wipe with soft cotton cloth after wear. Store flat in provided velvet-lined box."
    }
  },
  {
    id: "AHB-107",
    name: "Jaipuri Meenakari & Kundan Openable Kada (Pair)",
    category: "Kundan Bangles",
    categoryId: "kundan",
    price: 799,
    originalPrice: 1599,
    discount: 50,
    rating: 4.9,
    reviewsCount: 44,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["2.4", "2.6", "2.8"],
    colors: ["Pink & Green Meenakari", "Royal Blue Meena", "White Jadau"],
    stock: 14,
    isTrending: false,
    isBestSeller: true,
    isNewArrival: false,
    tag: "Royal Rajasthan Craft",
    description: "Hand-painted reverse Meenakari enamel art with genuine foil-backed uncut Kundan stones on the face. Accented with tiny pearl jhumki droplets and side screw opening.",
    specifications: {
      "Craft": "Jaipuri Jadau & Hand Enameling",
      "Material": "Lead-free brass with 22K matte gold wash",
      "Set Contains": "Pair of 2 Openable Kadas",
      "Occasion": "Weddings, Mehendi, Haldi, Royal Banquets"
    }
  },
  {
    id: "AHB-108",
    name: "Handcrafted Rainbow Silk Thread Festive Bangles (Set of 12)",
    category: "Thread Bangles",
    categoryId: "thread",
    price: 299,
    originalPrice: 599,
    discount: 50,
    rating: 4.6,
    reviewsCount: 28,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["2.2", "2.4", "2.6", "2.8"],
    colors: ["Multicolor Festive", "Pink & Orange", "Yellow & Green", "Red & Gold"],
    stock: 25,
    isTrending: false,
    isBestSeller: false,
    isNewArrival: true,
    tag: "100% Hand-wound Silk",
    description: "Carefully wound fine mulberry silk thread over smooth core bangles, decorated with rhinestone stone chains, pearl laces, and ball chains.",
    specifications: {
      "Material": "Pure Bangalore Silk Thread, crystal chain, pearl border",
      "Set Contains": "12 Handcrafted Silk Bangles",
      "Occasion": "Seemantham, Baby Shower, Haldi, Festive Gifting"
    }
  },
  {
    id: "AHB-113",
    name: "Custom Personalized Bridal Name Chooda with Latkan",
    category: "Kundan Bangles",
    categoryId: "kundan",
    price: 1199,
    originalPrice: 2399,
    discount: 50,
    rating: 5.0,
    reviewsCount: 19,
    image: "/assets/royal_blue_bridal_set.jpg",
    additionalImages: [
      "/assets/royal_blue_bridal_set.jpg"
    ],
    sizes: ["2.4", "2.6", "2.8", "2.10", "Custom Measurement"],
    colors: ["Bridal Red & Gold", "Rani Pink & Gold", "Royal Blue & Gold", "Deep Maroon"],
    stock: 20,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: true,
    tag: "Personalized with Name",
    description: "Grand bridal chooda set customized with bride and groom names in golden acrylic script, accompanied by hanging pearl latkans, floral kundan borders, and crystal glass spacers.",
    specifications: {
      "Material": "Kundan stones, acrylic nameplate, brass alloy, pearl latkans",
      "Customization": "Bride & Groom names in golden script",
      "Set Contains": "Full Bridal Set with Latkans"
    }
  },
  {
    id: "AHB-114",
    name: "Ruby Kundan bangles",
    category: "Kundan Bangles",
    categoryId: "kundan",
    price: 799,
    originalPrice: 1599,
    discount: 50,
    rating: 4.8,
    reviewsCount: 12,
    image: "/assets/ruby_black_set.jpg",
    additionalImages: [
      "/assets/ruby_black_set.jpg"
    ],
    sizes: ["2.4", "2.6", "2.8"],
    colors: ["Ruby Red & Gold", "Green & Gold"],
    stock: 15,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: true,
    tag: "Handcrafted Kundan",
    description: "Handcrafted Ruby Kundan bangles crafted with faceted ruby glass stones and uncut kundan settings.",
    specifications: {
      "Craft": "Handmade Kundan work",
      "Material": "Brass alloy, Kundan stones",
      "Set Contains": "Pair of 2 Broad Kadas"
    }
  },
  {
    id: "AHB-115",
    name: "Royal Peacock Blue & Gold Silk Thread Kada (Set of 4)",
    category: "Thread Bangles",
    categoryId: "thread",
    price: 349,
    originalPrice: 699,
    discount: 50,
    rating: 4.8,
    reviewsCount: 22,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["2.4", "2.6", "2.8"],
    colors: ["Peacock Blue & Gold", "Rani Pink & Gold", "Emerald & Gold"],
    stock: 20,
    isTrending: false,
    isBestSeller: true,
    isNewArrival: true,
    tag: "Custom Saree Match",
    description: "Rich royal peacock blue silk thread wrapped broad kadas embellished with golden ball chains and floral crystal stone florets. Color can be customized to match your saree.",
    specifications: {
      "Material": "Mulberry silk thread, crystal chain, brass beads",
      "Set Contains": "4 Broad Kadas",
      "Occasion": "Festive, Saree Pairing, Gifting"
    }
  },
  {
    id: "AHB-116",
    name: "Rani Pink Mirror Work Silk Thread Bangles (Set of 14)",
    category: "Thread Bangles",
    categoryId: "thread",
    price: 399,
    originalPrice: 799,
    discount: 50,
    rating: 4.7,
    reviewsCount: 31,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["2.2", "2.4", "2.6", "2.8"],
    colors: ["Rani Pink", "Yellow & Green", "Maroon & Orange"],
    stock: 18,
    isTrending: true,
    isBestSeller: false,
    isNewArrival: true,
    tag: "Authentic Mirror Art",
    description: "Vibrant Rani Pink silk thread bangles studded with real miniature reflective craft mirrors and golden zari borders. Perfect for Navratri Garba and Sangeet celebrations.",
    specifications: {
      "Material": "Pure silk thread, craft mirrors, golden zari",
      "Set Contains": "14 Bangles (7 per wrist)",
      "Occasion": "Mehendi, Sangeet, Navratri"
    }
  }
];

const initialCoupons = [
  { code: "AHB10", discountType: "percentage", value: 10, minOrder: 0, description: "Flat 10% OFF on all orders" },
  { code: "FIRST100", discountType: "flat", value: 100, minOrder: 499, description: "₹100 OFF on your first purchase above ₹499" },
  { code: "KUNDAN20", discountType: "percentage", value: 20, minOrder: 899, description: "20% OFF on Kundan orders above ₹899" }
];

const initialReviews = [
  {
    id: "rev-1",
    author: "Pooja Hegde",
    city: "Bengaluru, Karnataka",
    rating: 5,
    date: "2 days ago",
    product: "Ruby Kundan Velvet Designer Bangle Set",
    comment: "The ruby kundan set is breathtaking! The black velvet base feels so soft on the wrist and the stones shine like real diamonds in wedding lights. Sindhu ji packed it with so much love!",
    verified: true
  },
  {
    id: "rev-2",
    author: "Ananya Sharma",
    city: "Mysuru, Karnataka",
    rating: 5,
    date: "1 week ago",
    product: "Royal Blue & Kundan Bridal Chooda Set",
    comment: "Ordered this royal blue kundan set for my reception. Everyone was asking where I got it! Arrived safely in 2 days in Bengaluru. High quality and sturdy kundan work.",
    verified: true
  },
  {
    id: "rev-3",
    author: "Kavitha Rajan",
    city: "Chennai, Tamil Nadu",
    rating: 5,
    date: "2 weeks ago",
    product: "Handcrafted Rainbow Silk Thread Festive Bangles",
    comment: "The silk thread finish is so neat and smooth. Matched my silk saree color perfectly. Wonderful craftsmanship!",
    verified: true
  }
];

const initialOrders = [
  {
    orderId: "AHB-ORD-849201",
    createdAt: new Date(Date.now() - 3600000 * 28).toISOString(),
    customer: {
      name: "Pooja Hegde",
      mobile: "9845012345",
      email: "pooja.hegde@example.com",
      address: "Flat 402, Sai Residency, 5th Cross, Vidyaranyapura",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560097"
    },
    items: [
      {
        id: "AHB-101",
        name: "Ruby Kundan Velvet Designer Bangle Set",
        price: 399,
        quantity: 1,
        size: "2.6",
        color: "Black & Ruby",
        image: "/assets/ruby_black_set.jpg"
      }
    ],
    subtotal: 399,
    discount: 39.9,
    deliveryFee: 49,
    total: 408.1,
    paymentMethod: "Razorpay (UPI - Google Pay)",
    paymentStatus: "Paid",
    orderStatus: "Out for Delivery",
    trackingNumber: "DEL-AHB-9921482",
    courierPartner: "Delhivery Express"
  }
];

module.exports = {
  initialCategories,
  initialProducts,
  initialCoupons,
  initialReviews,
  initialOrders
};
