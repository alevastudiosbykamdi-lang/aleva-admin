// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";
// import Container from "../../shared/Container";

// const PHOTOS = {
//   feat1:
//     "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/768577093_18619987075046222_278684741398209575_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&_nc_map=urlgen_bucketless&ig_cache_key=Mzk1OTMyNDY5Mjc2NDA0MDYzMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMjM4NC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=dIn4RMoF_XsQ7kNvwFsuLgX&_nc_oc=AdrbKyDIzXWpe53wI66qKrgkIhcnEIPx6cfmPmIahbrRruSXyYzXFF6hOmLe__iY6gM&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=amlJ1kPbHHF_YaKoVJGYBQ&_nc_ss=7a22e&oh=00_AQIrMFPXMOZQZu-PAncLiWbFbbKcqaNGtkHvFwdPFMbiQg&oe=6AB18B11",
//   feat2:
//     "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/784616517_18100751381526719_3240527462971613481_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=Mzk2OTU3NDA1MTY0ODYzNzE3NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMzI3Ny5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=u_xj4iXb0bEQ7kNvwHG8Q7J&_nc_oc=Adq0cBCgRuK1UEchqD1SSj53XPsQQbW28Y_utklpxLv6Y_LoRPS7F4v8Y0Uhvlz8O74&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=amlJ1kPbHHF_YaKoVJGYBQ&_nc_ss=7a22e&oh=00_AQKQY1cyRSsm8LUljxjnJvyV4aVfFUoSGfPmezDo1hcvKw&oe=6AB1940A",
//   feat3:
//     "https://instagram.flos5-3.fna.fbcdn.net/v/t51.82787-15/742302286_18610251058046222_5054258524433405536_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=MzkzNjcwMzExMTA0MDI3NDkyNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMjgzMi5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=-arx7EzJ-HkQ7kNvwENzQzR&_nc_oc=Adr7HBMjtCmrqo7bMzYcCgjIjsKOzGJAqQWnNcPNAhP1SNg3ljNH-d-U-W909sXvCGQ&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-3.fna&_nc_gid=heSog-vidSP4xR3qjbE0_g&_nc_ss=7a22e&oh=00_AQJm6qttdmDr8mr-KNK-sS0v9DTYXz-UOVz66gPe02oGjw&oe=6AB1B3A4",
//   feat4:
//     "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/724321028_18602805235046222_3389979842695014040_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&_nc_map=urlgen_bucketless&ig_cache_key=MzkyMDA5MDU4MjE3ODg5MzkzNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMzI3Ny5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=1JxyfelKQoEQ7kNvwHw4DzN&_nc_oc=AdpDlT0X3Ad-7z7eGWCnYiqxl5PH3Vhi775WOw0nG8_rJDVvA_uQvZswE8pUqf3ykpk&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=BM98xLsU3nCho-YAeMxBAA&_nc_ss=7a22e&oh=00_AQJ5rDlRLtdF6zsFE2A5THlm3ZmHXYwNslbRnW0AB635ag&oe=6AB1AFBD",
//   feat5:
//     "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/718935749_18600029458046222_7812893613994905874_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=MzkxMjk2ODAwNzk5MDMxODc5OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMzI3Ny5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=MSGO2YQjrWUQ7kNvwH3_FG9&_nc_oc=AdoGBLYFpWLjBCFDv3DaIm4-U2HqI8W-s9XL_WpIRG_F2QLajOgW_yHMa0zL4cNkklM&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=BM98xLsU3nCho-YAeMxBAA&_nc_ss=7a22e&oh=00_AQJDEj3HgH4A2hgnfhFU2ywP3e1GN3YvmkVL8ZBtsCtZxA&oe=6AB1AB92",
//   feat6:
//     "https://instagram.flos5-3.fna.fbcdn.net/v/t51.82787-15/652381776_18576436483046222_2715951926461435756_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MTkwNDI2NzY3NDIxODIxNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=OiNoivh0BqcQ7kNvwE7kNh5&_nc_oc=AdqgIFIYkssl-4-7XaGyD9bk7num19glGPDUCAINNnEN_9mBtMYdsVHVkpv9fwNGTh0&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-3.fna&_nc_gid=u2M_QYIZDlj_UR6Ihf9S9g&_nc_ss=7a22e&oh=00_AQIlvcVr4EGkBToGj7bvGhzI8rlKxkw26U2ZmabCx2CDTQ&oe=6AB19460",
//   feat7:
//     "https://instagram.flos5-2.fna.fbcdn.net/v/t51.75761-15/502726122_18513250750046222_3940846186221911272_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ig_cache_key=MzY0MzAxNTQwNjIzOTY3NDk1Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=fNKe6MTASU4Q7kNvwF515G3&_nc_oc=AdqSrCD4AvakxKsDH_aau7HjfAZIaXxIn3J1y5NRMZr0L1VbONsaITKmURQ8P74Wk6Q&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=3qEvcS8wQjobj5qK11d4hw&_nc_ss=7a22e&oh=00_AQLovhZmYpnGs5AU78Uobjp3KqKbZENoRHsrcHSQBNIiWQ&oe=6AB1B593",
//   feat8:
//     "https://instagram.flos5-3.fna.fbcdn.net/v/t51.82787-15/586848268_18548583982046222_5509188626810627660_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=Mzc3MDcxNjY3MjQyNDk0Nzc2Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=6HPz-zauCSIQ7kNvwFI-mSY&_nc_oc=AdpDNBC6Zq2EIea_jDdRn5xpceEjGyTLEnbOIZXxoL6XaQWD1rMP_IfqE-b7s1EZR8M&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-3.fna&_nc_gid=vagFZArjrzYOwsbPrzSgFA&_nc_ss=7a22e&oh=00_AQLTXIXe9pUWslCw3sFNubweeE56zT9nToPmTGVjW_Ik4A&oe=6AB1B1CD",
// };

// const Gallery = () => {
//   const images = [
//     { src: PHOTOS.feat1, alt: "Couple embracing at sunset" },
//     { src: PHOTOS.feat2, alt: "Editorial portrait" },
//     { src: PHOTOS.feat3, alt: "Wedding by the water" },
//     { src: PHOTOS.feat4, alt: "Portrait" },
//     { src: PHOTOS.feat5, alt: "Couple photography" },
//     { src: PHOTOS.feat6, alt: "Editorial portrait" },
//     { src: PHOTOS.feat7, alt: "Wedding photography" },
//     { src: PHOTOS.feat8, alt: "Portrait photography" },
//   ];

//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActive((current) => (current + 1) % images.length);
//     }, 3500);

//     return () => clearInterval(timer);
//   }, [images.length]);

//   const visibleImages = Array.from({ length: 4 }, (_, index) => {
//     return images[(active + index) % images.length];
//   });

//   return (
//     <div className="bg-[#F7F0E8]/95">
//       <Container className="md:py-32">
//         {/* Header */}
//         <motion.div
//           className="mb-14 flex items-end justify-between"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{
//             duration: 0.8,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//         >
//           <div>
//             <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
//               Gallery
//             </p>

//             <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-light italic leading-[1.1] text-[#2C2825]">
//               Moments worth
//               <br />
//               remembering.
//             </h2>
//           </div>

//           <Link
//             href="/portfolio"
//             className="hidden border-b border-[#2C2825] pb-[2px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-opacity hover:opacity-50 md:inline-block"
//           >
//             View All
//           </Link>
//         </motion.div>

//         {/* Carousel */}
//         <div className="grid grid-cols-2 gap-3 overflow-hidden md:grid-cols-4 md:gap-4">
//           {" "}
//           {visibleImages.map((image, index) => (
//             <motion.div
//               key={`${image.src}-${active}-${index}`}
//               className={`group overflow-hidden ${
//                 index % 2 === 1 ? "md:mt-10" : "md:mt-0"
//               }`}
//               initial={{ opacity: 0, x: 80 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{
//                 duration: 0.7,
//                 delay: index * 0.08,
//                 ease: [0.22, 1, 0.36, 1],
//               }}
//             >
//               {" "}
//               <div className="aspect-[3/4] overflow-hidden">
//                 {" "}
//                 <img
//                   src={image.src}
//                   alt={image.alt}
//                   className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
//                 />{" "}
//               </div>{" "}
//             </motion.div>
//           ))}{" "}
//         </div>
//         {/* Progress */}
//         <div className="mt-8 flex items-center justify-between">
//           <div className="flex gap-2">
//             {images.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setActive(index)}
//                 className="h-px w-6 bg-[#2C2825]/20 transition-all"
//                 aria-label={`Show gallery image ${index + 1}`}
//               >
//                 <span
//                   className={`block h-full transition-all duration-300 ${
//                     active === index ? "w-full bg-[#2C2825]" : "w-0"
//                   }`}
//                 />
//               </button>
//             ))}
//           </div>

//           <span className="font-sans text-[0.6rem] uppercase tracking-[0.2em] text-[#9E9180]">
//             0{active + 1} / 0{images.length}
//           </span>
//         </div>

//         {/* Mobile link */}
//         <div className="mt-10 md:hidden">
//           <Link
//             href="/portfolio"
//             className="inline-block border-b border-[#2C2825] pb-[2px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-opacity hover:opacity-50"
//           >
//             View All Work
//           </Link>
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default Gallery;


"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Container from "../../components/shared/Container";

const PHOTOS = {
    feat1:
      "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/768577093_18619987075046222_278684741398209575_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&_nc_map=urlgen_bucketless&ig_cache_key=Mzk1OTMyNDY5Mjc2NDA0MDYzMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMjM4NC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=dIn4RMoF_XsQ7kNvwFsuLgX&_nc_oc=AdrbKyDIzXWpe53wI66qKrgkIhcnEIPx6cfmPmIahbrRruSXyYzXFF6hOmLe__iY6gM&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=amlJ1kPbHHF_YaKoVJGYBQ&_nc_ss=7a22e&oh=00_AQIrMFPXMOZQZu-PAncLiWbFbbKcqaNGtkHvFwdPFMbiQg&oe=6AB18B11",
    feat2:
      "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/784616517_18100751381526719_3240527462971613481_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=Mzk2OTU3NDA1MTY0ODYzNzE3NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMzI3Ny5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=u_xj4iXb0bEQ7kNvwHG8Q7J&_nc_oc=Adq0cBCgRuK1UEchqD1SSj53XPsQQbW28Y_utklpxLv6Y_LoRPS7F4v8Y0Uhvlz8O74&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=amlJ1kPbHHF_YaKoVJGYBQ&_nc_ss=7a22e&oh=00_AQKQY1cyRSsm8LUljxjnJvyV4aVfFUoSGfPmezDo1hcvKw&oe=6AB1940A",
    feat3:
      "https://instagram.flos5-3.fna.fbcdn.net/v/t51.82787-15/742302286_18610251058046222_5054258524433405536_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=MzkzNjcwMzExMTA0MDI3NDkyNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMjgzMi5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=-arx7EzJ-HkQ7kNvwENzQzR&_nc_oc=Adr7HBMjtCmrqo7bMzYcCgjIjsKOzGJAqQWnNcPNAhP1SNg3ljNH-d-U-W909sXvCGQ&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-3.fna&_nc_gid=heSog-vidSP4xR3qjbE0_g&_nc_ss=7a22e&oh=00_AQJm6qttdmDr8mr-KNK-sS0v9DTYXz-UOVz66gPe02oGjw&oe=6AB1B3A4",
    feat4:
      "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/724321028_18602805235046222_3389979842695014040_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&_nc_map=urlgen_bucketless&ig_cache_key=MzkyMDA5MDU4MjE3ODg5MzkzNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMzI3Ny5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=1JxyfelKQoEQ7kNvwHw4DzN&_nc_oc=AdpDlT0X3Ad-7z7eGWCnYiqxl5PH3Vhi775WOw0nG8_rJDVvA_uQvZswE8pUqf3ykpk&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=BM98xLsU3nCho-YAeMxBAA&_nc_ss=7a22e&oh=00_AQJ5rDlRLtdF6zsFE2A5THlm3ZmHXYwNslbRnW0AB635ag&oe=6AB1AFBD",
    feat5:
      "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/718935749_18600029458046222_7812893613994905874_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=MzkxMjk2ODAwNzk5MDMxODc5OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMzI3Ny5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=MSGO2YQjrWUQ7kNvwH3_FG9&_nc_oc=AdoGBLYFpWLjBCFDv3DaIm4-U2HqI8W-s9XL_WpIRG_F2QLajOgW_yHMa0zL4cNkklM&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=BM98xLsU3nCho-YAeMxBAA&_nc_ss=7a22e&oh=00_AQJDEj3HgH4A2hgnfhFU2ywP3e1GN3YvmkVL8ZBtsCtZxA&oe=6AB1AB92",
    feat6:
      "https://instagram.flos5-3.fna.fbcdn.net/v/t51.82787-15/652381776_18576436483046222_2715951926461435756_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MTkwNDI2NzY3NDIxODIxNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=OiNoivh0BqcQ7kNvwE7kNh5&_nc_oc=AdqgIFIYkssl-4-7XaGyD9bk7num19glGPDUCAINNnEN_9mBtMYdsVHVkpv9fwNGTh0&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-3.fna&_nc_gid=u2M_QYIZDlj_UR6Ihf9S9g&_nc_ss=7a22e&oh=00_AQIlvcVr4EGkBToGj7bvGhzI8rlKxkw26U2ZmabCx2CDTQ&oe=6AB19460",
    feat7:
      "https://instagram.flos5-2.fna.fbcdn.net/v/t51.75761-15/502726122_18513250750046222_3940846186221911272_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ig_cache_key=MzY0MzAxNTQwNjIzOTY3NDk1Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=fNKe6MTASU4Q7kNvwF515G3&_nc_oc=AdqSrCD4AvakxKsDH_aau7HjfAZIaXxIn3J1y5NRMZr0L1VbONsaITKmURQ8P74Wk6Q&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=3qEvcS8wQjobj5qK11d4hw&_nc_ss=7a22e&oh=00_AQLovhZmYpnGs5AU78Uobjp3KqKbZENoRHsrcHSQBNIiWQ&oe=6AB1B593",
    feat8:
      "https://instagram.flos5-3.fna.fbcdn.net/v/t51.82787-15/586848268_18548583982046222_5509188626810627660_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=Mzc3MDcxNjY3MjQyNDk0Nzc2Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=6HPz-zauCSIQ7kNvwFI-mSY&_nc_oc=AdpDNBC6Zq2EIea_jDdRn5xpceEjGyTLEnbOIZXxoL6XaQWD1rMP_IfqE-b7s1EZR8M&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-3.fna&_nc_gid=vagFZArjrzYOwsbPrzSgFA&_nc_ss=7a22e&oh=00_AQLTXIXe9pUWslCw3sFNubweeE56zT9nToPmTGVjW_Ik4A&oe=6AB1B1CD",
      feat9:
      "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/637695380_18566546128046222_7636435965874108402_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=MzgzMzMyMzc5ODMzMDc1NzY1OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=Ifj92iWU2mAQ7kNvwEK3zi9&_nc_oc=Adpn_2jdCSH10tVrMzzqezJBUJVLouScvN12BG7ab5mggU3VxNivcN71BQZspA3mIwA&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=ovbJPGpvHMjCNbG54bvmGw&_nc_ss=7a22e&oh=00_AQLXVbn3U_6I8nPWeJqHvHYnflHwPMX4RJ3hoH9x-HvZ8g&oe=6AB1A455"
  };
  

const Gallery = () => {
  const images = [
    { src: PHOTOS.feat1, alt: "Couple embracing at sunset" },
    { src: PHOTOS.feat2, alt: "Editorial portrait" },
    { src: PHOTOS.feat3, alt: "Wedding by the water" },
    { src: PHOTOS.feat4, alt: "Portrait" },
    { src: PHOTOS.feat5, alt: "Couple photography" },
    { src: PHOTOS.feat6, alt: "Editorial portrait" },
    { src: PHOTOS.feat7, alt: "Wedding photography" },
    { src: PHOTOS.feat8, alt: "Portrait photography" },
    { src: PHOTOS.feat9, alt: "Portrait photography" },
  ];

  // Duplicate the images so the carousel can keep moving forward
  const carouselImages = [...images, ...images, ...images];

  const [active, setActive] = useState(images.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => current + 1);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  // After moving through the first copy, silently jump
  // to the identical position in the middle copy.
  useEffect(() => {
    if (active >= images.length * 2) {
      const timeout = setTimeout(() => {
        setActive(images.length);
      }, 850);

      return () => clearTimeout(timeout);
    }
  }, [active, images.length]);

  return (
    <section className="bg-[#F7F0E8]/95 min-h-screen">
      <Container className="py-20 md:py-32">
        {/* Header */}
        <div className="mb-12 flex items-end justify-between md:mb-16">
          <div>
            <p className="mb-4 font-sans text-[0.65rem] font-medium uppercase tracking-[0.3em] text-[#7B6B52]">
              Gallery
            </p>

            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-[#2C2825]">
              Moments worth
              <br />
              <span className="italic">remembering.</span>
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="hidden border-b border-[#2C2825] pb-1 font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#2C2825] transition-opacity hover:opacity-50 md:block"
          >
            View All
          </Link>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-3 md:gap-4"
            animate={{
              x: `calc(-${active * 25}% - ${active * 12}px)`,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {carouselImages.map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                className={`group w-[calc(50%-6px)] shrink-0 overflow-hidden md:w-[calc(25%-12px)] 
                  
                `}
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Progress */}
        <div className="mt-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {images.map((_, index) => {
              const currentIndex = active % images.length;

              return (
                <button
                  key={index}
                  onClick={() => setActive(images.length + index)}
                  aria-label={`Go to gallery image ${index + 1}`}
                  className="group py-2"
                >
                  <span
                    className={`block h-px transition-all duration-300 ${
                      currentIndex === index
                        ? "w-8 bg-[#2C2825]"
                        : "w-4 bg-[#2C2825]/25 group-hover:bg-[#2C2825]/50"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <Link
            href="/portfolio"
            className="border-b border-[#2C2825] pb-1 font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#2C2825] transition-opacity hover:opacity-50 md:hidden"
          >
            View All
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default Gallery;
