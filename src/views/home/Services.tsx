
import Link from "next/link";

const serviceItems = [
  {
    name: "Portraits",
    slug: "portraits",
    img: "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/733692615_18609994312046222_546271450296156253_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ig_cache_key=MzkzNjA5NjYwODA5MzUzMzA2Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMjM4NC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=xMH5zTrzg-IQ7kNvwEKQqkd&_nc_oc=Adq83sAKPqN4TFKy9oqchuM7njX2SPGP5fgVjdruiaX9aM7iZAi8_t_0MPUjEZdaLK4&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=heSog-vidSP4xR3qjbE0_g&_nc_ss=7a22e&oh=00_AQKl3mJXwygafaD-Ks2RR6Gw5kRgW2zva_JlIoM0VnXvWg&oe=6AB1A0D0",
    from: "$250",
  },
  {
    name: "Weddings",
    slug: "weddings",
    img: "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/785599795_18625806547046222_1385354662670229391_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=Mzk3MDg3MjQ0MjU1OTI5NDYyMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMzI3Ny5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=9QiS0BYQ9yQQ7kNvwGgYjAL&_nc_oc=Adr5o2pdUuEMA4PhEafeafE5wMa7YgTpxWHqALSUZVGybb16Sh2I5kgofniOVcgWQus&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=amlJ1kPbHHF_YaKoVJGYBQ&_nc_ss=7a22e&oh=00_AQL_1ANdLQxT2EWPXNl3Uyx67ggvpY9oHeIZFdDWXeljPA&oe=6AB186BC",
    from: "$2,500",
  },
  {
    name: "Children",
    slug: "children",
    img: "https://instagram.flos5-3.fna.fbcdn.net/v/t51.82787-15/524035445_18524168332046222_1477139126099069269_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ig_cache_key=MzY4NTE4MzQ1NjcwNzU4MjEyNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=EyGSgDcR1acQ7kNvwFeOQv5&_nc_oc=AdqfIi8Iq1FbPoXyWursxhIxCdeyv8WqwqoQHKrKvAk4GMKoaAVei7R4gPj1saWMeBI&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-3.fna&_nc_gid=ZZ5IAHEphgAc9f31VggmiA&_nc_ss=7a22e&oh=00_AQJ6X1pPOgWKzctA4WI_VJLd35pFkmkM0sJ6dWKxGjmTDA&oe=6AB1A988",
    from: "$350",
  },
  {
    name: "Birthday",
    slug: "birthdays",
    img: "https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/551343105_18535131934046222_8314933486111358965_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=MzcyNzI4OTk1NDA0MTU5NTE0Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=wcrn5mufyUcQ7kNvwGECGfy&_nc_oc=Adob2hbYEIp9byzJgK4roBNGcCkrQaKr4jSDz4q-t5ZQePcTXo3gkkyfDpG7EBStxQw&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=ftD--LxMJXA8UAImY3H3eQ&_nc_ss=7a22e&oh=00_AQLD0REVZtXYWvGSVddTQkgR9ULXZhrk8Uc-Ncb34_jThw&oe=6AB1BA73",
    from: "$300",
  },
  {
    name: "Maternity",
    slug: "maternity",
    img: "https://instagram.flos5-3.fna.fbcdn.net/v/t51.82787-15/686921384_18591138973046222_4898200002702375610_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=Mzg5MDkxNTA4MzI4NzE2MDIwOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=e0J1yX1EnxQQ7kNvwHxOV46&_nc_oc=AdoCqh2xkWfvfrHl0SvodqM7g5oWNbW7ReWiJ8kAkRDdPYH1c_mDNJWPXMUFy_scU3M&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-3.fna&_nc_gid=z1dwZS-EM2KOuKXpL1Ws2w&_nc_ss=7a22e&oh=00_AQJRGpedMUCS3_8c_9Hqqng7JpOwZtVsomXc2kXkd6vOgw&oe=6AB19457",
    from: "$275",
  },
  {
    name: "Couples",
    slug: "couples",
    img: "https://instagram.flos5-2.fna.fbcdn.net/v/t51.75761-15/488239274_18503012128046222_4378162738045953704_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=MzYwNDY1MjUzODAzMDc5NzM1Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=vHvduk6SpKMQ7kNvwF72JXZ&_nc_oc=AdowzRZ7zDMr0-RUVM6h9VO-cygSmKEw7ZhlKaDVJWhCN-sSr1pTYwkC8usW8GE_uD8&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=VbbFIlWLG7T2ZvJliuXTzw&_nc_ss=7a22e&oh=00_AQL0Umyj-eoDFSKIHOedtKfoYio0ZQGfsCp3vmYn--6SmQ&oe=6AB1C4C3",
    from: "$400",
  },
];

const Services = () => {
  return (
    <div>
      <section className="bg-[#EDE3D6] py-20 md:py-28">
        <div>
          <div className="mb-14 text-center">
            <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
              What I Do
            </p>

            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-light italic text-[#2C2825]">
              Every kind of beautiful
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
            {serviceItems.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group relative block overflow-hidden"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#DDD4C5]">
                  {/* Image */}
                  <img
                    src={svc.img}
                    alt={svc.name}
                    className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:blur-[3px]"
                  />

                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/35" />

                  {/* Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <p className="mb-2 font-serif text-2xl font-light italic text-white md:text-3xl">
                      {svc.name}
                    </p>

                    <p className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/90">
                      From {svc.from}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex justify-center gap-4">
            <Link
              href="/services"
              className="border border-[#2C2825] px-8 py-[14px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-all duration-200 hover:bg-[#2C2825] hover:text-[#F7F0E8]"
            >
              View All Services
            </Link>

            <Link
              href="/booking"
              className="bg-[#2C2825] px-8 py-[14px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-opacity duration-200 hover:opacity-80"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

