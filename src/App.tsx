/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Heart, Star, Instagram, Facebook, Youtube, Music2, Send, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, RefObject, useEffect } from 'react';

const heroImages = [
  "https://lh3.googleusercontent.com/p/AF1QipPpxeMFQt4BHP48GCQzo_6b3sazkJ0b1A333OVu=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/p/AF1QipN0LYXFuzexg7ffTW227ZV9f1nHgKi8z0ubcgfj=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/p/AF1QipP1XmkP6MfUqC6La0PIICwb5kruReGHcI_h4zc3=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/p/AF1QipPN6Bm6JjStlHGFC2b8XQ0JxBXQuoXXLB11a0tO=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/p/AF1QipOXiAhWSKVKs6BdbTxEg7vYA5azwJjVRhElDSdz=s680-w680-h510-rw"
];

const products = [
  {
    id: 5,
    name: "Vintage Floral Dress",
    price: "$65",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/659128282_17959292928063770_6360859420395999939_n.jpg?stp=dst-jpegr_tt6&_nc_cat=100&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeFOeWNErY8iY2kQMYojHNGeTulyUF3YK4hO6XJQXdgriMpWkRoj6gw_QtaA68Z_ozUFTSnDte9tBaS0qkZAwc-v&_nc_ohc=1DwL5YwaagAQ7kNvwFmmUjb&_nc_oc=AdoATsB-xqy0Xh2x30KonDgUsN6CcqbdAB4boQZoFlbnXO9Y7sfgyHcF-ZxHBj_ShZA&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=S_RyohbGAnFv3W_64X71bg&_nc_ss=7a3a8&oh=00_Af02Jdfmp88wRsiqp9Qk9tDGOxoUuP3zsatflAFcJjTktQ&oe=69D229D2",
    category: "Clothing"
  },
  {
    id: 6,
    name: "Retro Patterned Blouse",
    price: "$38",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/658935253_17959292901063770_2994691304620320227_n.jpg?stp=dst-jpegr_tt6&_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEt2UBZYd7fdj5lfYeeRlZ0zSqjsC5UCzzNKqOwLlQLPL_g9lWQ398p8nDUEX3f33Gjuud2YnHQc9wtsCDShcbj&_nc_ohc=FQC5evPclQwQ7kNvwHvLol7&_nc_oc=AdqTjEEdUUVGhEqxw2w28OdUFPm-P6h2L1wBlhc-F8hHV0FpHEsvjNNhsVvDTpqeMn4&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=FYqJnOegOZ9eDk1D6POF-Q&_nc_ss=7a3a8&oh=00_Af1RvZet1wAz28KWOO7q_7aVsgBnnkdCtu2H6sNpX4l20A&oe=69D23F21",
    category: "Clothing"
  },
  {
    id: 7,
    name: "Classic Silk Scarf",
    price: "$25",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/656823755_17959292892063770_6472368298468299077_n.jpg?stp=dst-jpegr_tt6&_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEI7ClcLJ6OalUjJE0rFGaukM3ovcnwA9mQzei9yfAD2e0PNd4xxf56PKBDwe3G8AACrzUjBYP3qykYvWJHuSv2&_nc_ohc=b8ICedUZwswQ7kNvwHaeaBu&_nc_oc=AdocqV3MoWqlQ6-2HBeYk0jIw1F_gB0jldTyC8i2WNlpfLCtDFcWemGiOEymBCJQMYE&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=UovAQCcSImdXjByeNp9oQA&_nc_ss=7a3a8&oh=00_Af2mjKfyl3aiDgx_Bdq5-JArphr4PTrh85bxkBbPykEnEw&oe=69D22ED7",
    category: "Clothing"
  },
  {
    id: 8,
    name: "Vintage Lace Top",
    price: "$42",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/658332351_17959292859063770_2214720577945713551_n.jpg?stp=dst-jpegr_tt6&_nc_cat=109&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGypVsbuKLBlsnrOCYmX79Zovsga9lTolWi-yBr2VOiVVAAMfTOkC9hZ6q1Gm-f9zp_zbr0BYmU4Njkc_FaX2do&_nc_ohc=888I8rl_WiIQ7kNvwFK1lgA&_nc_oc=AdoQJfRTJQmOVw61EVrdblKn_vLLKu8X62TErEI9M70qv09Ouu-UGVd3v0nz_4kYkFU&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=J5cIcgDszfxNlJ_Gs9GrpQ&_nc_ss=7a3a8&oh=00_Af1cRImCyfdG-jt_cv08A20XAElsvsLLx36mv49JzHr9CA&oe=69D23D08",
    category: "Clothing"
  },
  {
    id: 9,
    name: "Retro Velvet Skirt",
    price: "$55",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/657394857_17959292880063770_1813179675045982252_n.jpg?stp=dst-jpegr_tt6&_nc_cat=102&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEOGW8S0x4ig-x-YIf2fX44_HfIsy3RxRD8d8izLdHFEOrxv20vMqQiP8E7dofC7kezLwoeakJEAalLNfDWy6cJ&_nc_ohc=r9FEMwWuQ2cQ7kNvwEVq9KG&_nc_oc=AdqF_02_O44IE1fRDcmtzH2Z0g6IeMXkMYCAoBC_IHUFcQk_bT8wBrSs9DGpBjKnBn8&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=1S8tRaYu-PyMpLz4mnzwHw&_nc_ss=7a3a8&oh=00_Af1XMcP1kTnxlQ-Lth8reT1jni-3zbJN4bdfSNQ_MlwAww&oe=69D22AB3",
    category: "Clothing"
  },
  {
    id: 10,
    name: "Classic Wool Coat",
    price: "$145",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/657404397_17958886383063770_2901446659136421576_n.jpg?stp=dst-jpegr_tt6&_nc_cat=108&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeERtIjau3d1elX0Sq8tqEm8fQOe0uUUXPx9A57S5RRc_OzCDoTtfN4lY-NW6skUPdXSKxeLpfjL9YEAtriAytbc&_nc_ohc=k1OhmqN1mIkQ7kNvwGLRB7q&_nc_oc=AdqMt05a3pGz9zpcQKaTBU3zDkAk2m8bLWActTn5XfDSwRx6QTewfqc6RH-Mm_imAbc&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=3s6wruBZU9CuhtBwAHDqpg&_nc_ss=7a3a8&oh=00_Af2BWXaqSJ-ys74PYrO43V4hFudBrGgqMGvxBoysWNf1DA&oe=69D22F66",
    category: "Clothing"
  },
  {
    id: 11,
    name: "Vintage Satin Gown",
    price: "$180",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/656461613_17958886332063770_7051942669082093830_n.jpg?stp=dst-jpegr_tt6&_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEhOthVYEx_Tj2IJMMRjoOpKwMMCKgy_g4rAwwIqDL-Dq3_QxrMRlU0Dr1EZyVQMiC2c-yFi1o8PJ9lfL9Z3_Cj&_nc_ohc=LLSrU2_ibo4Q7kNvwEEee7k&_nc_oc=AdrITEAZZqQV3XGfHl7omcsp0h2V1A1SUSllguuTOhKptSB15YkHKyZqbVLlE8j5uEo&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=GQ_I-BfwbdZ3HqdmQgBzcQ&_nc_ss=7a3a8&oh=00_Af0ri02eBJ5u042XbmXzKkGTjBe_F_mWZUDOdAcLoNUyOg&oe=69D25030",
    category: "Clothing"
  },
  {
    id: 12,
    name: "Retro Denim Skirt",
    price: "$48",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/656427716_17958886374063770_2743732092372086714_n.jpg?stp=dst-jpegr_tt6&_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEsySqUBShr4TC06Qla3GUPGdS1YqxshrYZ1LVirGyGth-c-tcov9PGXKDG1zZ73pjPLuQqU16yx21lHozrJssK&_nc_ohc=re4YCrVZ7IQQ7kNvwEravvK&_nc_oc=AdrxbPMzCaWmruYfM-6fyOD1iXFOruf0vX1ydrKoe68Sz3_n5cpiaAGZrefQDz9-H8s&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=Vgbmh84aVfDB1Gn5TLPslg&_nc_ss=7a3a8&oh=00_Af1cjSR5ETvVTd8lpxaz9Cb-9ouojkirluWUn_o0xs5tdQ&oe=69D22C2D",
    category: "Clothing"
  },
  {
    id: 13,
    name: "Classic Linen Dress",
    price: "$72",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/657395711_17958886338063770_9164538410666705434_n.jpg?stp=dst-jpegr_tt6&_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeFLfgMMSap1zOhPJnf7ynNB4ixiYrZi1tDiLGJitmLW0NgfiT1K_86ptk6-U8NyCIPpijmf34TGInZIeyW4w8dU&_nc_ohc=vGFYc-OH8RAQ7kNvwFJIehv&_nc_oc=Adriw5KzVxYploOGtGV5NUQfVMd0X-Mlp87OAumfP0sXAHTy6fYtdVIXuk0Siu5-3BA&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=qHCXI2PsJID00W05EXw84A&_nc_ss=7a3a8&oh=00_Af1B5hdkAecPTw7P8L1t1q0o58IddTlo1pDPZjFn1JS-AQ&oe=69D22AA7",
    category: "Clothing"
  },
  {
    id: 14,
    name: "Vintage Chiffon Scarf",
    price: "$22",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/658787000_17958886311063770_4487386772310068258_n.jpg?stp=dst-jpegr_tt6&_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEXmW9EbRGCbFEOvxJ8LlPlXTx7WQAvQXldPHtZAC9BeTqJUGTTYhFqeYJcYEkgKui1ea605jVlBq-PwgOduqCs&_nc_ohc=ZeRdienDRDwQ7kNvwGmNi25&_nc_oc=Adp-dobHEb9uCmNYEdz4bcz7bl_B4hs1HtibHLFuOZOQxQJwVaxnnNdFumNQ-0O9TE8&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=us991Ijkk74HplgeC8z4cQ&_nc_ss=7a3a8&oh=00_Af13dV403IkfGOh64BzdiBd6HQWq6ONuHwN7B29yUk3QWQ&oe=69D22A5B",
    category: "Clothing"
  },
  {
    id: 15,
    name: "Retro Cotton Tee",
    price: "$28",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/643039621_17958886365063770_3554290873610563309_n.jpg?stp=dst-jpegr_tt6&_nc_cat=108&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGWbfiIxLGNz1EQXM7WcTkvE1PTT2svXooTU9NPay9eigmn_BPt1tT3pbcTh3-TH04W92dQ4C5c4XOnjo7-RyN0&_nc_ohc=UDHsHBn8OKAQ7kNvwH3138Y&_nc_oc=Adr7KPaA4HuNzKCVp4Klu6TW0RaUXfG0tHlxtOl6_ltwuW6TqSsc2iT1QEhd1bLp8uw&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=TJx5i-wxe4imEeZs6tDLow&_nc_ss=7a3a8&oh=00_Af1wIM4vsJ-IQ1lJnr3ky1Td2ilD9_evfs23yAgUXN11Zg&oe=69D24371",
    category: "Clothing"
  },
  {
    id: 16,
    name: "Classic Leather Jacket",
    price: "$165",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/657428643_17958598080063770_2537030637835644816_n.jpg?stp=dst-jpegr_tt6&_nc_cat=111&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEI6UU6xKMkfTUGB3VK7rm648-EEq8sinPjz4QSryyKcyH8iuujLdZ9jgAGILC_VHgp7esrBSdC6dLRqiWXKQHM&_nc_ohc=Xv2YwnzJA2UQ7kNvwHo5rWj&_nc_oc=AdoBUcu-MOdocKeWjszMkxjwMqzl6UUMzRSeRNCJzmqSa4y9jxMRBRuHZRkjGLfyZKM&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=gwtmH9QkWG_iuR0lXfo3KQ&_nc_ss=7a3a8&oh=00_Af16ukzkqRMo_IOg1FRXR6X0DNRxmwNejf516Q94moyIpQ&oe=69D22B48",
    category: "Clothing"
  },
  {
    id: 17,
    name: "Vintage Knit Sweater",
    price: "$45",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/658154280_17958598035063770_4438350818271414319_n.jpg?stp=dst-jpegr_tt6&_nc_cat=100&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeHrmZO-yfK9EhdtC5f-5AAcsZuQvBiVhTGxm5C8GJWFMcUwCWn_OP3u01-m0-UZKqgh6yGhqtXMAELLBnZVwCb3&_nc_ohc=gWilDl6pc3QQ7kNvwHRunIp&_nc_oc=Ado7J8CZY5-_46E1I6qmWuwH5kTOnWrxY9pYCbGmMc5lIyTlMU4X4RVbhPQ1SjzjDu0&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=QTfNd_8ecS_ecXWGvhuK-g&_nc_ss=7a3a8&oh=00_Af13XhdkerxVdGOc3YmnxGU81XbG9tRrQDvCwplNbWM6lg&oe=69D2340F",
    category: "Clothing"
  },
  {
    id: 18,
    name: "Retro Plaid Skirt",
    price: "$42",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/656850272_17958598173063770_4093646735060476457_n.jpg?stp=dst-jpegr_tt6&_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGTWGB1_gS4TMUfbH8xHBs8lUIrbJnUmFiVQitsmdSYWDPeb8NvQJNtwQk9HaURNSMiGJBSZBGq9Fq19z7uwC2M&_nc_ohc=vQEjp3MecpoQ7kNvwEKtarY&_nc_oc=AdouyF-cHH5BAnP2HubyvtSZLDWdQeLZTu8knjh1H2Eh5_DWfJvRS1tlwCZd-83dZ6Y&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=CJATXQnrvTDRLk1KJc5L-w&_nc_ss=7a3a8&oh=00_Af2R6GlYQ2eJ9fj0SkrV7YpwMt41OD2SwPuNbj0coRuprg&oe=69D25F11",
    category: "Clothing"
  },
  {
    id: 19,
    name: "Classic Evening Gown",
    price: "$210",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/656521475_17958598089063770_8313381334901281852_n.jpg?stp=dst-jpegr_tt6&_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEvzzXJZRGfUMw33qHvUb_k7TS7oAztCZHtNLugDO0JkTxf3PQuM98IJrsrbGoPN-fI1r7d_9h9eTTl5UZiu57z&_nc_ohc=PZ3slW3nOncQ7kNvwHV8Pz_&_nc_oc=AdoaQm4KzQLA-AyeEoOALAtm0bz3LHtpoV6PYbem-cocyUf6FBALMniZ7yDMomN9CkA&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=qjgiOTGmfPrXsWYjY3C7SA&_nc_ss=7a3a8&oh=00_Af2L3nGDGU0gxnZRHH6MLkYa5_n5g28_8bIWCb17NhkY8g&oe=69D22BD3",
    category: "Clothing"
  },
  {
    id: 20,
    name: "Vintage Boho Dress",
    price: "$78",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/657290523_17958598128063770_1776718501142136593_n.jpg?stp=dst-jpegr_tt6&_nc_cat=106&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEMK8rf9dp2QmC7PmTlrB7yqgrHhSezIlqqCseFJ7MiWrYVw44FvNHXryie9CMAZua-G6iJOGDbSfZV-HqbKxld&_nc_ohc=f3_8SoGleSEQ7kNvwFHoy60&_nc_oc=AdrIkFXVgYTkK7MQNFKvWoeVgoAZnTBmPJlKqKQgcxhauyjaKgoTBVWm_4_1kB-KujM&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=Q6O_qQcjLLR1NzksEd-ZCg&_nc_ss=7a3a8&oh=00_Af2bIHhknbARjGqOi8OoF_KJFxOxhF7mLKuqyLUPwxpjIw&oe=69D25980",
    category: "Clothing"
  },
  {
    id: 21,
    name: "Retro High-Waisted Pants",
    price: "$52",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/655692272_17958480495063770_6830567094548778083_n.jpg?stp=dst-jpegr_tt6&_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeHpU1T4dSTj8YAHUAZhDBuH1cwkbNRL6OzVzCRs1Evo7KIjHaQiAhboTBeijaYFRcF7nUxP6GquVWrH1-xTYeDF&_nc_ohc=4hir7DDGaBUQ7kNvwHaOWgO&_nc_oc=AdqU6T0hr2eKhwuCytc-OxcUgO5rThzpN8-v68lUTya6LCe-eW5dU1Uw_kUyQQicX_M&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=yZ_jI9DJ4SRMSq6F6UlpGg&_nc_ss=7a3a8&oh=00_Af1LJxd8mHe7nINcYLNxB7ceJO4fdgQtbTGjTJikXeLQVg&oe=69D244C1",
    category: "Clothing"
  },
  {
    id: 22,
    name: "Classic Trench Coat",
    price: "$125",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/656626681_17958229119063770_4762070749131480948_n.jpg?stp=dst-jpegr_tt6&_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeG5w9GE_oe7EQek5028MTS84TWOV4Pi4O7hNY5Xg-Lg7t6EsLwAZWBID2KobII1uK9dZ-fPHYdUyWrDZZyY3GYm&_nc_ohc=hRC9E2bwcqcQ7kNvwHABXbi&_nc_oc=AdoZf0WhapEY07Ptw3cgsUCTxMox63n0SYB7T3WBKsTe6zsH7Ixv1WM3JDx1DD-sVW8&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=6UWhorDHjZkmXO7oCIoNRw&_nc_ss=7a3a8&oh=00_Af2Vjcbx9sG92jpPNZsgekldZNkycbrC_sbdCey7UVAO6Q&oe=69D24606",
    category: "Clothing"
  },
  {
    id: 23,
    name: "Vintage Embroidered Top",
    price: "$46",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/656432125_17958480471063770_4519181194631530557_n.jpg?stp=dst-jpegr_tt6&_nc_cat=111&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEmYmUqrbQCQTxXOM41PuzyjJLqKx5euQqMkuorHl65ClIuS1IpBIfaiJyYCqlvGdeQDIr7DKsKtOy9P0nvpWIu&_nc_ohc=msIz8s9HlqMQ7kNvwHhDCh5&_nc_oc=AdqOaoSaTh51cvJ09NE7LXDPZxt5w3NQzWF0V7cMMuLxuRROMycPXfPZx6suSRWZjNM&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=5yWmrjXEDu7j-SVr-AdVjw&_nc_ss=7a3a8&oh=00_Af3xDWIThBcFI9QF-WDH3iJFYulxzrzqjZNt3z4NUODAyQ&oe=69D2365A",
    category: "Clothing"
  },
  {
    id: 24,
    name: "Retro Polka Dot Dress",
    price: "$68",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/652766794_17957349426063770_2064211864145606792_n.jpg?stp=dst-jpegr_tt6&_nc_cat=106&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeH8WeRqblYriAdS3DuJhZe3pUwjLJikU8ilTCMsmKRTyBiM9W5ZUI8mhrLCwAeaWAEERom3B8b_HOG6d15iJ8-W&_nc_ohc=YQCEGtpe4IAQ7kNvwFx_TSB&_nc_oc=Adq5xcUhUnj3NPo6kYFeq9q78XcLKLcnJ4qpo7Y8_PY1UNjx0c2YigudZnu_MvxF5Gc&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=51tBCzYcNb8TMD4TATUHNw&_nc_ss=7a3a8&oh=00_Af0Ww7JvkCZ0dpZMBk4e_Skh0gcOTFsEI-bWiNS0xeylLg&oe=69D22AEB",
    category: "Clothing"
  },
  {
    id: 25,
    name: "Classic Cashmere Wrap",
    price: "$95",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/651044658_17956719249063770_6055478267346694953_n.jpg?stp=dst-jpegr_tt6&_nc_cat=104&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEx9xpfBYbeitnj1u8ZNESUxDm6tfWkOE_EObq19aQ4Ty_134VpDhKRjNdDcsOaV007MPfaBtN3ZnWcHbqQosh1&_nc_ohc=YW_6dv_Y1DkQ7kNvwEETL3l&_nc_oc=AdqhOXDNBusOE5N1R2urGi_lDrRiVffksSXA-ZJ8P9PPEPWVT5_heXvyzKVEYtNBXrw&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=jPSGy94570keoUfey0nGHQ&_nc_ss=7a3a8&oh=00_Af2xu9ABtJWEk0pKALSL_-EMhLY7419a61dhwpiBRXNxGQ&oe=69D24E4D",
    category: "Clothing"
  },
  {
    id: 26,
    name: "Vintage Sequin Dress",
    price: "$155",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/651050372_17956719357063770_7575303415981692967_n.jpg?stp=dst-jpegr_tt6&_nc_cat=102&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGae_M3s07BQTdHDB7NQIJ2nAjC1ktCgEmcCMLWS0KASQSjiU4aH_MmyDCXPgSREveFnZfX8Yk1AjbSySVaIQgs&_nc_ohc=R23x0tLoUV4Q7kNvwHQRpqS&_nc_oc=AdrZNeMCFstZu-pCBEJ7Zu5uCv1SMNeui-zFib2yaxgpvJb1RCH57gDWvYckowFWumU&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=hSU0B6cmgIYReX80NZdliw&_nc_ss=7a3a8&oh=00_Af3ydzIdX6EA5nmalNDvuHM2tW0ine9pAPw7jEHBkB8oAQ&oe=69D23CCC",
    category: "Clothing"
  },
  {
    id: 27,
    name: "Retro Corduroy Jacket",
    price: "$82",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/651973688_17956719252063770_4413917141226301941_n.jpg?stp=dst-jpegr_tt6&_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeHrcptMeofscIwZm2i3spWhkkTlC9RfbimSROUL1F9uKakKxCI1dcFNKCboTUJOnU73AWdflsBw51a2ef1kNu0-&_nc_ohc=0Rw_ZjyHqcUQ7kNvwFGnyf3&_nc_oc=AdoLFoJ-XSwJo236PmdUruAlsR_A5I0hMj_mCTD5RwisUApmRLYYuqd00NGVT8hN7Yo&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=gFKfqafm0-t30nyMuufXQw&_nc_ss=7a3a8&oh=00_Af3045Z-HEwJ7KRCj03PMN8h52Al2ykTKWyR6-MY9K9t7A&oe=69D2524E",
    category: "Clothing"
  },
  {
    id: 28,
    name: "Classic A-Line Skirt",
    price: "$44",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/651035793_17956719183063770_4292656393075302370_n.jpg?stp=dst-jpegr_tt6&_nc_cat=106&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEwoGlVbwloeiIzA3qK_GPu2srmJxCyrUHayuYnELKtQRx46Hol_ycD9snje3PPsC6sEgDA6NBD_epiKD7sYdg_&_nc_ohc=qdLNCHM1ZVAQ7kNvwGFcJz0&_nc_oc=AdrdZDienTCG6RMfXQk0-9wSFWXw0cGn3qCch9l_dwxMHaACK09ugM8T0K1esd1_Ddk&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=yvFvj7jbxOq_aEPDlxEHTQ&_nc_ss=7a3a8&oh=00_Af1mADksd7KRelIEyeLWH9hs41R_pcAkBOQZauqVyVVtGA&oe=69D24298",
    category: "Clothing"
  },
  {
    id: 29,
    name: "Vintage Tulle Gown",
    price: "$240",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/650809732_17956719354063770_1222879921013861282_n.jpg?stp=dst-jpegr_tt6&_nc_cat=104&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeHrHeHJbxUoROyoLLyCkvmeA4IRqrvjTBQDghGqu-NMFMKOJgCxCVWR6ZNcyR41OtP7_M49FdCvGmoGfGJgyXqT&_nc_ohc=sH-ASguBepsQ7kNvwEDi2P-&_nc_oc=AdqHgzKniGuMPaWh4ZPjrkeVZrH-4gAfNcw9J__fiHrJvjM-QiHW2sMkZ8cnpkv3EwI&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=1AB6jQn6iKKSWlJIIQEhpg&_nc_ss=7a3a8&oh=00_Af1Bd-yxliKQNMln0a6EVXge2W6JxPQCWr-8wwELTvXYdA&oe=69D241C2",
    category: "Clothing"
  },
  {
    id: 30,
    name: "Retro Striped Top",
    price: "$34",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/650793063_17956719330063770_5100652863999421689_n.jpg?stp=dst-jpegr_tt6&_nc_cat=103&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeE7m6-_eFRPuU-_uVKo0eu0SiKi_ybNbJdKIqL_Js1sl1J37Nl7yL2hiOzFysHJbuSidftqry2tOdUYz0V4jZyB&_nc_ohc=xRhK8GDQPvAQ7kNvwEOMwW1&_nc_oc=AdqVSJhXIbGf2R1Jb-pKFlnISK51ZDZP1NVJ0zE4oJ096ngNzg-zw7DXgty5PWTxM50&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=gEVJKsWESH_4ldpsPbmZJQ&_nc_ss=7a3a8&oh=00_Af3micvEXn2zCJlmtcJfdsIRi_rVCX97NyUN36msjzjm5g&oe=69D232B4",
    category: "Clothing"
  },
  {
    id: 31,
    name: "Classic Blazer",
    price: "$88",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/651152683_17956719192063770_5187759162152300736_n.jpg?stp=dst-jpegr_tt6&_nc_cat=109&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeFfqzWIqDm8-ls_VjhNEbk13Q8i0Bpl7-LdDyLQGmXv4tkNqJh77cFmsZFS9ZYwRKBSRmGMpOBnQuY_o5z6oSdm&_nc_ohc=QcarPJGsYX4Q7kNvwEnD2AK&_nc_oc=Adpu6D2LCm_R7qcVP5WWhdSzRFwlWYKfmjsp8s-wn28iXCiLAD63Rln8EWTyhR3JIrE&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=n_NHSHEwgOooLdVZcKiZAw&_nc_ss=7a3a8&oh=00_Af0uneZLQ-V69W-lYKLS53SVSbVuWPkVacoqBC413_ga9Q&oe=69D23721",
    category: "Clothing"
  },
  {
    id: 32,
    name: "Vintage Maxi Dress",
    price: "$92",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/648683439_17956453269063770_185774237819337181_n.jpg?stp=dst-jpegr_tt6&_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeFZmPxA9lhLsqkvGPFglAcUDdK8WFVsXEgN0rxYVWxcSKJuMwrr_PGhZpZMPSMQJuoZ0xOG3YQLHroUmp5blV01&_nc_ohc=7PJc7Pd-6eMQ7kNvwFGytl-&_nc_oc=AdpAqdBn2o0o9T5tWBb9ZbywCM8gBA_hGg8Ajlh_s0p3KooXJtid3TZxMFZO59G9_gY&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=AePvnQEbKLvKKwiLoTli3w&_nc_ss=7a3a8&oh=00_Af1TpOLLZZ_iz4B78X-TssofLW9gtIT_KN6a6DTYUi6ELQ&oe=69D246B6",
    category: "Clothing"
  },
  {
    id: 33,
    name: "Retro Cardigan",
    price: "$48",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/640466616_17955011643063770_2903417595706131405_n.jpg?stp=dst-jpegr_tt6&_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeH2bP4wawWPitTlmMLxsC1iq5UFcKlZ6h-rlQVwqVnqH0Ac1W-eOv6lYE6WdzjFY2Gp9_LMc3dx3zNPSE9siZW8&_nc_ohc=I2pnZqNJjgQQ7kNvwECn0BC&_nc_oc=Adrb72GvwQUH5v4mtb6NSftbhBSsfocq_PLW_s_YoGivMKdx7s4L95IVJl5f0ORSWMQ&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=yU9cCLCafXish1VgTrT3cA&_nc_ss=7a3a8&oh=00_Af0S2R3yekm-BNOI9VPB-cZph_LZxRhvMwqdi6e4tMd_QQ&oe=69D23FFD",
    category: "Clothing"
  },
  {
    id: 34,
    name: "Classic Pencil Skirt",
    price: "$40",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/642224105_17955011634063770_8740481049075498171_n.jpg?stp=dst-jpegr_tt6&_nc_cat=102&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEN_wQSNqx-RELAu6f7ax2QPljH813I5pQ-WMfzXcjmlFZ96_EGYb3TLd3bx9TuZmg5tTNSva5rQBCiPVz6b6cl&_nc_ohc=1xHyJdovrlYQ7kNvwGDW8x5&_nc_oc=Adpl6yCC6ZNhKkFd0HemTiGnMHkLSMnL6YDjNVCg8P-C5Oe1pY-d5C15JzA8-HG9iJc&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=qoHCvn0zUVoOgaUVjNwbPA&_nc_ss=7a3a8&oh=00_Af34GvyNevbqL-qmWCuo9PlImqWV1LypefoN5GhN-X8P_w&oe=69D22BAE",
    category: "Clothing"
  },
  {
    id: 35,
    name: "Vintage Wrap Dress",
    price: "$85",
    rating: 5,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/634353158_17953596441063770_1464288349750488436_n.jpg?stp=dst-jpegr_tt6&_nc_cat=104&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeHwGkshVXk5CwScKHsijBOhnTUVpZQLkROdNRWllAuREwNAfp36H1pR-x1ToR_qfDm7W_lvqTITO1gk2THXmMwh&_nc_ohc=Zk6cno3n1lgQ7kNvwFr9cLA&_nc_oc=AdrP9cmC13Rhacr88bHJL51-fgmiYmG0IKZr6MZol__UQ5Nwahan3wh0rdLWuOUiceI&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=Oa22y4aF3Cd7OWva6Vk4zQ&_nc_ss=7a3a8&oh=00_Af3L9lYL2a5GwMlipn9OUmQby3xeDbUkBoYcRpgxsLQ0PQ&oe=69D25106",
    category: "Clothing"
  },
  {
    id: 36,
    name: "Retro Bomber Jacket",
    price: "$110",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/627642363_17952672528063770_3877645100500730173_n.jpg?stp=dst-jpegr_tt6&_nc_cat=102&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGYoAO0bo6A8_gkFR7Rxjlfu8wxeVn_K0e7zDF5Wf8rR2G5A502VYdjgL0ZpfmYqwTlYzeyDpk8kxDRLE8f2tG_&_nc_ohc=BjzwndDm3dUQ7kNvwF7jUcx&_nc_oc=Ado5qIunQ1qimMp0hRMhPbhxhS5HD--zx0c5nUB_XgrghJyjh9nKEx-iX7gT49_kZG0&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=PJGUFQ_b5LSqACZdvr6qiQ&_nc_ss=7a3a8&oh=00_Af1yqUSgtSr0Jr66wGrcDiR6i0GFNZq5f1sTvrr_6iKVBQ&oe=69D25903",
    category: "Clothing"
  },
  {
    id: 37,
    name: "Classic Shift Dress",
    price: "$64",
    rating: 4,
    image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/620848075_17951397567063770_56298644203148993_n.jpg?stp=dst-jpegr_tt6&_nc_cat=104&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEtnRibntzFdLt7uaZ06SSDNs2OAsKyNh02zY4CwrI2HTVUKgY7mMhbxDMdn5EwUcemEQhWpg_kKElt2sMdizJp&_nc_ohc=0qEcR4pREsAQ7kNvwFBPHhE&_nc_oc=Adqyr23Nug0sD83XvVAxUqnMQUji-vkJ3axTF9OjYgEPWbWVDDaG-9tMhhYUE09aJeY&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=cLVmflX-QZyKDR4qJB9XUg&_nc_ss=7a3a8&oh=00_Af0Jj7w7-JN7iFaSSrs4r4PsZRxZloCWkp55lz3i5tEdsg&oe=69D257EE",
    category: "Clothing"
  }
];

const reviews = [
  {
    id: 1,
    text: "Incredible collection and knowledgeable staff. Found the perfect retro dress!",
    author: "Sarah J.",
    rating: 5
  },
  {
    id: 2,
    text: "Best vintage store in Florida. Always find unique treasures.",
    author: "David L.",
    rating: 5
  },
  {
    id: 3,
    text: "A trip down memory lane. Great atmosphere and prices.",
    author: "Emily R.",
    rating: 5
  }
];

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState('');
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const orderFormRef = useRef<HTMLDivElement>(null);
  const collectionRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (ref: RefObject<HTMLDivElement | null>) => {
    setIsMenuOpen(false);
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquiry = (productName: string) => {
    setSelectedProduct(productName);
    scrollToSection(orderFormRef);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center py-4 md:py-6 px-6 md:px-16 transition-all duration-300 ${
        scrolled 
          ? 'bg-vintage-cream/95 backdrop-blur-md shadow-md text-vintage-brown' 
          : 'bg-gradient-to-b from-black/60 to-transparent text-vintage-cream'
      }`}>
        <div className={`text-2xl md:text-3xl font-serif italic cursor-pointer transition-colors hover:text-vintage-gold ${
          scrolled ? 'text-vintage-brown' : 'text-vintage-gold text-glow-black'
        }`} onClick={() => scrollToSection(heroRef)}>Mount Dora Vintage</div>
        
        <nav className="hidden lg:flex gap-12 text-xs uppercase tracking-[0.3em] font-semibold">
          <button 
            onClick={() => scrollToSection(heroRef)} 
            className={`transition-colors relative group ${scrolled ? 'text-vintage-brown hover:text-vintage-gold' : 'text-vintage-cream hover:text-vintage-gold text-glow-black'}`}
          >
            Home
            <span className={`absolute -bottom-2 left-0 w-full h-px scale-x-0 group-hover:scale-x-100 transition-transform ${scrolled ? 'bg-vintage-gold' : 'bg-vintage-gold'}`}></span>
          </button>
          <button 
            onClick={() => scrollToSection(collectionRef)} 
            className={`transition-colors relative group ${scrolled ? 'text-vintage-brown hover:text-vintage-gold' : 'text-vintage-cream hover:text-vintage-gold text-glow-black'}`}
          >
            Collection
            <span className={`absolute -bottom-2 left-0 w-full h-px scale-x-0 group-hover:scale-x-100 transition-transform ${scrolled ? 'bg-vintage-gold' : 'bg-vintage-gold'}`}></span>
          </button>
          <button 
            onClick={() => scrollToSection(aboutRef)} 
            className={`transition-colors relative group ${scrolled ? 'text-vintage-brown hover:text-vintage-gold' : 'text-vintage-cream hover:text-vintage-gold text-glow-black'}`}
          >
            About
            <span className={`absolute -bottom-2 left-0 w-full h-px scale-x-0 group-hover:scale-x-100 transition-transform ${scrolled ? 'bg-vintage-gold' : 'bg-vintage-gold'}`}></span>
          </button>
          <button 
            onClick={() => scrollToSection(orderFormRef)} 
            className={`transition-colors relative group ${scrolled ? 'text-vintage-brown hover:text-vintage-gold' : 'text-vintage-cream hover:text-vintage-gold text-glow-black'}`}
          >
            Order
            <span className={`absolute -bottom-2 left-0 w-full h-px scale-x-0 group-hover:scale-x-100 transition-transform ${scrolled ? 'bg-vintage-gold' : 'bg-vintage-gold'}`}></span>
          </button>
        </nav>

        <div className="flex gap-4 md:gap-6 items-center">
          <button 
            className={`lg:hidden transition-colors ${scrolled ? 'text-vintage-brown hover:text-vintage-gold' : 'text-vintage-cream hover:text-vintage-gold'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Hero Section - Modern Premium Layout */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-center justify-center">
        {/* Full-bleed Slideshow Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentHeroIndex}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0"
            >
              <img 
                src={heroImages[currentHeroIndex]} 
                alt="Vintage Hero" 
                className="w-full h-full object-cover vintage-filter brightness-[0.6]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/20 emboss-vintage"></div>
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-vintage-cream">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h1 className="text-6xl md:text-9xl font-serif mb-10 leading-[0.9] tracking-tighter text-glow-black">
              Timeless<br />
              <span className="italic text-vintage-gold">Elegance</span>
            </h1>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => scrollToSection(collectionRef)}
                className="group relative px-10 py-4 bg-vintage-gold text-vintage-brown font-bold uppercase tracking-widest text-xs overflow-hidden transition-all hover:pr-14"
              >
                <span className="relative z-10">Explore Collection</span>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">→</span>
              </button>
              <button 
                onClick={() => scrollToSection(orderFormRef)}
                className="px-10 py-4 bg-black text-white border border-black font-bold uppercase tracking-widest text-xs hover:bg-vintage-gold hover:text-vintage-brown hover:border-vintage-gold transition-all"
              >
                Inquire Now
              </button>
            </div>
          </motion.div>
        </div>

        {/* Slideshow Progress Bar */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-20">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentHeroIndex(i)}
              className="group py-4 px-2"
            >
              <div className={`h-0.5 transition-all duration-500 ${
                currentHeroIndex === i ? 'w-12 bg-vintage-gold' : 'w-6 bg-vintage-cream/30 group-hover:bg-vintage-cream/60'
              }`} />
            </button>
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-vintage-gold/50 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-vintage-gold/50 to-transparent"></div>
        </motion.div>
      </section>

      {/* Collection Section */}
      <section ref={collectionRef} className="py-20 px-4 md:px-12 bg-vintage-cream scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Featured Collections</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <motion.div 
                key={product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow group flex flex-col emboss-vintage"
              >
                <div className="aspect-square overflow-hidden rounded-md mb-4 bg-vintage-brown">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 vintage-filter"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-lg mb-1">{product.name}</h3>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-vintage-gold">{product.price}</span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < product.rating ? 'fill-vintage-gold text-vintage-gold' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
                <button 
                  onClick={() => handleInquiry(product.name)}
                  className="mt-auto w-full py-2 border border-vintage-gold text-vintage-gold text-xs uppercase tracking-widest font-semibold hover:bg-vintage-gold hover:text-vintage-brown transition-colors"
                >
                  Inquire Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Inquiry Form */}
      <section ref={orderFormRef} className="py-20 px-4 md:px-12 bg-vintage-brown text-vintage-cream scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Order Inquiry Form</h2>
            <p className="text-vintage-cream/70">Interested in a piece? Fill out the form below and we'll get back to you with availability and shipping details.</p>
          </div>
          
          <form className="space-y-6 bg-vintage-dark/30 p-8 md:p-12 rounded-lg border border-vintage-gold/20" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-vintage-gold font-semibold">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-vintage-brown/50 border border-vintage-gold/30 rounded-sm px-4 py-3 focus:outline-none focus:border-vintage-gold transition-colors text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-vintage-gold font-semibold">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-vintage-brown/50 border border-vintage-gold/30 rounded-sm px-4 py-3 focus:outline-none focus:border-vintage-gold transition-colors text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-vintage-gold font-semibold">Product of Interest</label>
              <select 
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full bg-vintage-brown/50 border border-vintage-gold/30 rounded-sm px-4 py-3 focus:outline-none focus:border-vintage-gold transition-colors text-sm appearance-none"
              >
                <option value="">Select a product...</option>
                {products.map(p => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
                <option value="Other">Other / General Inquiry</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-vintage-gold font-semibold">Message</label>
              <textarea 
                rows={4}
                placeholder="Tell us what you're looking for..."
                className="w-full bg-vintage-brown/50 border border-vintage-gold/30 rounded-sm px-4 py-3 focus:outline-none focus:border-vintage-gold transition-colors text-sm resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-vintage-gold text-vintage-brown py-4 rounded-sm font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all">
              <Send className="w-4 h-4" />
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-20 px-4 md:px-12 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <img 
              src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwepRG3xdTQtedpal1-dfVv_osi1okgDCZ9QZC4cV330oSceFOHH0lQ9BsR_cMGNuBIvkzLQ_MOnT7OMX4abNmdz1DvZwRR2RBIlmmdpn-cZn4Ao_cmpBp0DXR6LxiBxbw95tGrXN5Q=s680-w680-h510-rw" 
              alt="Mount Dora Vintage Storefront" 
              className="rounded-lg shadow-lg aspect-video object-cover vintage-filter"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl mb-6">About Mount Dora Vintage</h2>
            <p className="text-vintage-brown/80 leading-relaxed mb-6">
              Mount Dora Vintage is an authentic antique and vintage treasures from every era. From clothing and vinyl to furniture and décor, find your piece of history in Mount Dora, FL.
            </p>
            <p className="text-vintage-brown/80 leading-relaxed">
              This is one of local layout seen individual to discover some your store some during a coast success with each proportions to the reference.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-vintage-brown text-vintage-cream py-16 px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl text-center mb-12 uppercase tracking-widest text-vintage-gold">Contact/Info Section</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h4 className="text-vintage-gold uppercase text-xs tracking-widest mb-2">Address</h4>
                <p className="text-sm opacity-80">515 E 1st Ave, Mount Dora, FL 32757</p>
              </div>
              <div>
                <h4 className="text-vintage-gold uppercase text-xs tracking-widest mb-2">Phone</h4>
                <p className="text-sm opacity-80">+1 352-222-1544</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-vintage-gold uppercase text-xs tracking-widest mb-2">Weekly Hours</h4>
                <div className="flex justify-between text-sm opacity-80 max-w-[200px]">
                  <span>Mon-Sat:</span>
                  <span>10AM-6PM</span>
                </div>
                <div className="flex justify-between text-sm opacity-80 max-w-[200px]">
                  <span>Sun:</span>
                  <span>11AM-5PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-4 md:px-12 bg-vintage-cream">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl mb-2">Social Proof</h2>
          <div className="flex justify-center items-center gap-2 mb-12">
            <span className="text-2xl font-bold">5.0</span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-vintage-gold text-vintage-gold" />
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-lg shadow-sm text-left">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-vintage-gold text-vintage-gold" />
                  ))}
                </div>
                <p className="italic text-vintage-brown/80 mb-6">"{review.text}"</p>
                <p className="font-bold text-sm">- {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-vintage-dark text-vintage-cream/60 py-12 px-4 md:px-12 border-t border-vintage-cream/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-start">
          <div>
            <div 
              className="text-2xl font-serif italic text-vintage-gold mb-6 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => scrollToSection(heroRef)}
            >
              Mount Dora Vintage
            </div>
            <p className="text-sm">515 E 1st Ave, Mount Dora, FL 32757</p>
            <p className="text-sm">Phone: +1 352-222-1544</p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex gap-6">
              <Instagram className="w-5 h-5 cursor-pointer hover:text-vintage-gold transition-colors" />
              <Facebook className="w-5 h-5 cursor-pointer hover:text-vintage-gold transition-colors" />
              <Music2 className="w-5 h-5 cursor-pointer hover:text-vintage-gold transition-colors" />
              <Youtube className="w-5 h-5 cursor-pointer hover:text-vintage-gold transition-colors" />
            </div>
          </div>

          <div className="md:text-right">
            <p className="text-xs uppercase tracking-widest mb-4">© 2024 Mount Dora Vintage</p>
          </div>
        </div>
      </footer>

      {/* Mobile Menu Overlay - Placed at root level for absolute viewport coverage */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 w-full h-full z-[100] bg-vintage-dark flex flex-col items-center justify-center gap-10 text-vintage-cream lg:hidden"
          >
            <button 
              className="absolute top-8 right-6 text-vintage-cream hover:text-vintage-gold transition-colors p-2"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close Menu"
            >
              <X className="w-8 h-8" />
            </button>
            
            <div className="flex flex-col items-center gap-2 mb-8">
              <div className="text-3xl font-serif italic text-vintage-gold">Mount Dora Vintage</div>
              <div className="w-12 h-px bg-vintage-gold/30"></div>
            </div>
            
            <nav className="flex flex-col items-center gap-8">
              <button 
                onClick={() => scrollToSection(heroRef)} 
                className="text-xl uppercase tracking-[0.4em] font-light hover:text-vintage-gold transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection(collectionRef)} 
                className="text-xl uppercase tracking-[0.4em] font-light hover:text-vintage-gold transition-colors"
              >
                Collection
              </button>
              <button 
                onClick={() => scrollToSection(aboutRef)} 
                className="text-xl uppercase tracking-[0.4em] font-light hover:text-vintage-gold transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection(orderFormRef)} 
                className="text-xl uppercase tracking-[0.4em] font-light hover:text-vintage-gold transition-colors"
              >
                Order
              </button>
            </nav>
            
            <div className="flex gap-10 mt-16">
              <Instagram className="w-6 h-6 cursor-pointer hover:text-vintage-gold transition-colors" />
              <Facebook className="w-6 h-6 cursor-pointer hover:text-vintage-gold transition-colors" />
              <Youtube className="w-6 h-6 cursor-pointer hover:text-vintage-gold transition-colors" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
