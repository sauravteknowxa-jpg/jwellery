
import { Route, Routes , Link, useNavigate } from 'react-router-dom';
//import Home from './component/Home';
import './index.css'
// import Gems from './component/gems';
// import About from './component/About';
// import Contact from './component/Contact';
import Navbar from './component/Navbar';
import { FaArrowRight, FaArrowRightArrowLeft, FaFacebook, FaInstagram, FaLinkedin, FaPhone, FaWhatsapp } from 'react-icons/fa6';
import { CiClock1, CiMail } from 'react-icons/ci';
import {  faqList, jewelleryCollections,  liveConsultants, sellingJewellery } from './data';
import { useState } from 'react';
import { BiChevronDown, BiChevronRight, BiMapPin, BiPhone, BiRadio, BiX } from 'react-icons/bi';


// import Slider from 'react-slick';

import SliderImport from 'react-slick';
import axiosInstance from './api/axios';
import { FiMessageCircle } from 'react-icons/fi';
import { BsArrowRight, BsEye, BsEyeFill, BsShieldCheck } from 'react-icons/bs';
import { SiHeadlessui, SiWalkman } from 'react-icons/si';
import { GiSparkles } from 'react-icons/gi';
const Slider = SliderImport.default || SliderImport;

function Footer() {
  return (
    <footer className="bg-[#5a090b] border-t border-[#f8de9c] pt-16 pb-20 xl:pb-8 text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border- border-s-yellow-100">
          {/* Brand Col */}
          <div className=" lg:col-span-2 space-y-4 border-r border-[#ebdcb7] pr-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div >
                <img src="/image/grownidhi-logo.png" alt="" height="70" width="180"/>
              </div>
              {/* <span className="font-['Cinzel'] font-bold text-2xl tracking-wide bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent">
                AstroVeda
              </span> */}
            </Link>
            <p className="text-[#f8de9c] text-sm leading-relaxed max-w-sm">
              India's premier online astrology platform bringing timeless Vedic wisdom to your fingertips. 
              Connect with 15,000+ verified astrologers for love, career, marriage, and life clarity.
            </p>
            
          <div className="flex gap-4 pt-2">
            <a
              href="#store"
              className="flex items-center justify-center p-4 rounded-full
              bg-[#5a090b] text-[#ebdcb7] border border-[#ebdcb7]
              shadow-[0_4px_12px_rgba(0,0,0,0.5)]
              hover:bg-[#ebdcb7] hover:text-[#5a090b]
              hover:shadow-[0_8px_25px_rgba(90,9,11,0.5)]
              hover:scale-110 transition-all duration-300"
            >
              <FaFacebook className="text-2xl" />
            </a>

            <a
              href="#store"
              className="flex items-center justify-center p-4 rounded-full
              bg-[#5a090b] text-[#ebdcb7] border border-[#ebdcb7]
              shadow-[0_4px_12px_rgba(0,0,0,0.5)]
              hover:bg-[#ebdcb7] hover:text-[#5a090b]
              hover:shadow-[0_8px_25px_rgba(90,9,11,0.5)]
              hover:scale-110 transition-all duration-300"
            >
              <FaInstagram className="text-2xl" />
            </a>

            <a
              href="#store"
              className="flex items-center justify-center p-4 rounded-full
              bg-[#5a090b] text-[#ebdcb7] border border-[#ebdcb7]
              shadow-[0_4px_12px_rgba(0,0,0,0.5)]
              hover:bg-[#ebdcb7] hover:text-[#5a090b]
              hover:shadow-[0_8px_25px_rgba(90,9,11,0.5)]
              hover:scale-110 transition-all duration-300"
            >
              <FaLinkedin className="text-2xl" />
            </a>

            <a
              href="#store"
              className="flex items-center justify-center p-4 rounded-full
              bg-[#5a090b] text-[#ebdcb7] border border-[#ebdcb7]
              shadow-[0_4px_12px_rgba(0,0,0,0.5)]
              hover:bg-[#ebdcb7] hover:text-[#5a090b]
              hover:shadow-[0_8px_25px_rgba(90,9,11,0.5)]
              hover:scale-110 transition-all duration-300"
            >
              <FaWhatsapp className="text-2xl" />
            </a>
          </div>

          </div>

          {/* Col 1 */}
          <div className="space-y-3 border-r border-[#ebdcb7] pr-4">
            <h4 className="font-['Cinzel'] font-bold text-[#e6c777] tracking-wide text-sm">QUICK LINKS</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/astrologers?type=chat" className="hover:text-[#e6c777] transition-colors">Home</Link></li>
              <li><Link to="/astrologers?type=call" className="hover:text-[#e6c777] transition-colors">Heritage</Link></li>
              <li><Link to="/live" className="hover:text-[#e6c777] transition-colors">Collections</Link></li>
              <li><Link to="/astrologers?cat=Tarot" className="hover:text-[#e6c777] transition-colors">Blog</Link></li>
              <li><Link to="/astrologers?cat=Vedic" className="hover:text-[#e6c777] transition-colors">Contact Us</Link></li>
              <li><Link to="/astrologers?cat=Vedic" className="hover:text-[#e6c777] transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Col 2 */}
          <div className="space-y-3 border-r border-[#ebdcb7] pr-4">
            <h4 className="font-['Cinzel'] font-bold text-[#e6c777] tracking-wide text-sm">COLLECTIONS</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/kundli" className="hover:text-amber-400 transition-colors">Amaira</Link></li>
              <li><Link to="/kundli-matching" className="hover:text-amber-400 transition-colors">Pratha</Link></li>
              <li><Link to="/horoscope" className="hover:text-amber-400 transition-colors">Jhumka</Link></li>
              <li><Link to="/panchang" className="hover:text-amber-400 transition-colors">Polki</Link></li>
              <li><Link to="/calculators" className="hover:text-amber-400 transition-colors">Jadui</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3 border-r border-[#ebdcb7] pr-4">
            <h4 className="font-['Cinzel'] font-bold text-[#e6c777] tracking-wide text-sm">CUSTOMER SUPPORT</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/astrologers?type=chat" className="hover:text-[#e6c777] flex flex-row gap-2  items-center transition-colors"> <FaPhone className="text-[#e6c777]" />
              +91 6207841176</Link></li>              
              <li><Link to="/astromall" className="hover:text-[#e6c777] flex flex-row gap-2 items-center transition-colors"><CiMail className="text-[#e6c777] text-xl" /> info@jwellers.com</Link></li>
              <li><Link to="/blog" className="hover:text-[#e6c777] flex flex-row gap-2 items-center transition-colors"><CiClock1 className="text-[#e6c777] text-xl" /> MON-SAT: 10:00 AM - 8:00 PM</Link></li>
              
            </ul>
          </div>

          <div className="space-y-3 pr-4">
            <h4 className="font-['Cinzel'] font-bold text-[#e6c777] tracking-wide text-sm">NEWSLETTER</h4>
            <ul className="space-y-4 text-xs flex flex-col gap-2">
              
              <span>Stay updated with our latest collections $ exclusive offers.</span>
              
              
              <div className="relative w-full flex gap-2 max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full py-4 pl-5  rounded-xl
                  bg-white border border-[#ebdcb7]
                  text-[#5a090b] placeholder:text-gray-500
                  outline-none focus:ring-2 focus:ring-[#5a090b]
                  shadow-lg"
                />

                <button className="absolute right-2 top-1/2 -translate-y-1/2
                  text-[#5a090b] text-4xl  cursor-pointer">
                  <FaArrowRight className="bg-[#e6c777] p-1 rounded-lg text-white " />
                </button>
              </div>

            </ul>
          </div>

          

        </div>

          
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white">
          <span>© {new Date().getFullYear()} Grownidhi Technologies Pvt. Ltd. All rights reserved.</span>
          <span>Grownidhi is a traditional guidance science for introspection and reflection.</span>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="text-amber-400 hover:text-amber-300 transition-colors font-medium"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

function HomePage(){

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 1600,
    autoplay: true,
    autoplaySpeed: 3500,
    cssEase: "linear",
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  const featuredCategories = [
    { name: "Bridal Heirlooms", detail: "For your once-in-a-lifetime moments", image: "/image/cat-bridal-sets.webp" },
    { name: "Necklaces", detail: "A statement, made personal", image: "/image/cat-necklaces.webp" },
    { name: "Bangles", detail: "Tradition in every detail", image: "/image/cat-bangles.webp" },
    { name: "Earrings", detail: "The finishing touch", image: "/image/cat-earrings.webp" },
  ];

  return(
    <main className="overflow-hidden">
      
      
<section className="w-full bg-[#fffdf7] text-[#4d0607]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      
      {/* Left Side: Clean Typography & CTAs (No Absolute Overlay) */}
      <div className="lg:col-span-6">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e6c777] bg-[#f8efd9] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#5a090b]">
          Trusted Destination for Fine Jewellery
        </div>

        <h1 className="font-['Cinzel'] text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
          Grace in Every Gem,{" "}
          <span className="text-[#9b741d]">
            Crafted for Timeless Elegance
          </span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-[#62534b] leading-relaxed max-w-xl">
          Discover certified gold, diamond, and heritage jewellery collections handcrafted for weddings, milestones, and everyday grace.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
          <a
            href="/collection"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e6c777] to-amber-500 px-7 text-[#4d0607] font-semibold shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
          >
            Explore Collections <FaArrowRight className="text-sm" />
          </a>

          <a
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full border-2 border-[#5a090b] px-7 text-[#5a090b] font-semibold transition-all duration-300 hover:bg-[#5a090b] hover:text-white hover:-translate-y-0.5"
          >
            Book Appointment
          </a>

          <a
            href="tel:+916207841176"
            className="inline-flex h-12 items-center justify-center rounded-full border border-[#d8c49b] bg-[#f8efd9] px-6 text-[#5a090b] font-semibold transition-all duration-300 hover:bg-[#5a090b] hover:border-[#5a090b] hover:text-white hover:-translate-y-0.5"
          >
            Call Now
          </a>
        </div>
      </div>

      {/* Right Side: Unobstructed 4-Image Luxury Slider */}
      <div className="lg:col-span-6">
        <div className="w-full h-[360px] sm:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden border-2 border-[#e6c777]/50 shadow-[0_20px_50px_rgba(212,175,55,0.18)] bg-zinc-950">
          <Slider
            {...settings}
            className="w-full h-full [&_.slick-list]:h-full [&_.slick-track]:h-full [&_.slick-slide>div]:h-full"
          >
            {[
              {
                src: "/image/cat-necklaces.webp",
                alt: "Certified diamond jewellery showcase",
              },
              {
                src: "/image/cat-rings.webp",
                alt: "Handcrafted gold kangan collection",
              },
              {
                src: "/image/signature.webp",
                alt: "Bridal and fine gold necklace collection",
              },
              {
                src: "/image/cat-earrings.webp",
                alt: "Solitaire and gold ring collection",
              },
            ].map((slide, i) => (
              <div key={i} className="w-full h-full">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            ))}
          </Slider>
        </div>
      </div>

    </div>
  </div>
</section>


       <section className="py-16 bg-[#fffdf7] text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#5a090b] uppercase">
              CUSTOMER FAVOURITES
            </span>
            <h2 className="font-['Cinzel'] font-bold text-3xl sm:text-4xl text-[#5a090b] mt-1">
              Best Selling Jewellery
            </h2>
            <p className="text-sm text-zinc-800 mt-1">
              Our most-loved hallmarked gold and certified diamond designs, handcrafted for every occasion.
            </p>
          </div>

          <Link
            to="/collection"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#5a090b] hover:text-black transition-colors"
          >
            Explore All <BiChevronRight size={18} />
          </Link>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {sellingJewellery.map((item) => (
            <div
              key={item.id}
              className="bg-[#fffdf7] border border-[#e6c777]/80 hover:border-[#5a090b] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              {/* Upper Half: Clear Image + Top Left Badge */}
              <div className="h-48 bg-gradient-to-br from-[#fef3c7] to-[#fde68a] relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-[#5a090b] text-amber-300 text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full shadow">
                  {item.badge}
                </span>
              </div>

              {/* Lower Half: Category, Title, Description & View Details Button */}
              <div className="p-4 flex flex-col flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5a090b] mb-1">
                  {item.category} • {item.purity}
                </span>

                <h3 className="font-bold text-black text-base leading-snug mb-1.5">
                  {item.name}
                </h3>

                <p className="text-xs text-zinc-800 leading-relaxed mb-4 flex-1">
                  {item.description}
                </p>

                <div className="pt-3 border-t border-[#e6c777]/60">
                  <p className="text-sm font-bold text-black mb-2.5">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                  <Link
                    to="/collection"
                    className="w-full py-2.5 rounded-xl bg-[#5a090b] hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-1 shadow transition-all"
                  >
                    View Details <BiChevronRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  
<section className="relative isolate overflow-hidden bg-[#5a090b] py-16 sm:py-20 lg:py-24 text-[#fffdf7]">
  <div aria-hidden="true" className="absolute -right-32 -top-36 h-96 w-96 rounded-full border border-[#e6c777]/20" />
  <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#e6c777]/15" />
  <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
    <div className="max-w-xl">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#e6c777]/50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e6c777]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#e6c777]" />
        Find your signature
      </span>
      <h2 className="mt-5 font-['Cinzel'] text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
        Jewellery for the moments <span className="text-[#e6c777]">that stay with you.</span>
      </h2>
      <p className="mt-5 max-w-md text-sm leading-7 text-white/75 sm:text-base">
        From treasured bridal pieces to little everyday luxuries, find a design that feels like it was made for you.
      </p>
      <Link
        to="/collections"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#e6c777] px-6 py-3 text-sm font-bold text-[#4d0607] transition hover:-translate-y-0.5 hover:bg-[#f3d993]"
      >
        Explore all collections <FaArrowRight className="text-xs" />
      </Link>
    </div>

    <div className="grid grid-cols-2 gap-3 sm:gap-5">
      {featuredCategories.map((category, index) => (
        <Link
          key={category.name}
          to="/collections"
          className={`group relative isolate flex min-h-48 items-end overflow-hidden rounded-2xl border border-white/15 bg-[#3b0708] p-4 shadow-xl sm:min-h-60 sm:p-6 ${index % 2 === 1 ? "sm:translate-y-7" : ""}`}
        >
          <img
            src={category.image}
            alt={category.name}
            className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
          <div className="flex w-full items-end justify-between gap-2">
            <div>
              <h3 className="font-['Cinzel'] text-base font-semibold sm:text-xl">{category.name}</h3>
              <p className="mt-1 text-[11px] text-white/75 sm:text-xs">{category.detail}</p>
            </div>
            <span className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition group-hover:border-[#e6c777] group-hover:bg-[#e6c777] group-hover:text-[#4d0607]">
              <FaArrowRight className="text-[10px]" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>

<section className="py-16 md:py-20 bg-[#fffdf7]  text-zinc-900">
      <div className="max-w-7xl mx-auto ">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <img src="/image/home_promo_1.webp" alt="Heritage Jewellery" className="w-full rounded-2xl shadow-lg" />
            <img src="/image/home_promo_2.webp" alt="Contemporary Designs" className="w-full rounded-2xl shadow-lg" />
        </div>
      </div>
</section>

<section className="py-16 md:py-20 bg-[#fffdf7] text-zinc-900">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
      <div>
        <span className="text-xs font-bold tracking-widest text-[#5a090b] uppercase">
          SIGNATURE COLLECTIONS
        </span>
        <h2 className="font-['Cinzel'] font-bold text-2xl sm:text-3xl lg:text-4xl text-[#5a090b] mt-1">
          Bridal Gold & Certified Gemstones
        </h2>
        <p className="text-sm text-zinc-800 mt-1.5">
          Hallmarked gold jewellery and lab-certified gemstones crafted for timeless celebrations.
        </p>
      </div>
      <Link
        to="/collections"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5a090b] hover:text-black"
      >
        Explore all collections <BiChevronRight size={16} />
      </Link>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {jewelleryCollections.slice(0, 3).map((item) => (
        <div
          key={item.id}
          className="bg-[#fdf8eb] border border-[#e6c777]/80 hover:border-[#5a090b] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
        >
          <div className="h-44 bg-gradient-to-br from-[#fef3c7] to-[#fde68a] relative overflow-hidden">
            <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute top-3 left-3 bg-[#5a090b] text-white text-[10px] font-bold px-2.5 py-0.5 rounded shadow">
              {item.badge}
            </span>
          </div>
          <div className="p-5 flex flex-col flex-1">
            <h3 className="font-bold text-black text-base mb-1">{item.title}</h3>
            <span className="text-xs font-semibold text-[#5a090b] mb-2">
              {item.purity || item.temple || item.origin}
            </span>
            <p className="text-xs text-zinc-800 leading-relaxed mb-6 flex-1">{item.desc}</p>
            <div className="flex items-center justify-between pt-3 border-t border-[#e6c777]">
              <div>
                <b className="text-lg font-bold text-black">
                  ₹{item.price.toLocaleString("en-IN")}
                </b>
                <span className="text-xs text-zinc-600 line-through ml-2">
                  ₹{item.originalPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <Link
                to="/collections"
                className="px-3.5 py-1.5 rounded-lg bg-[#5a090b] hover:bg-black text-white font-bold text-xs transition-all"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-widest text-[#5a090b] uppercase">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="font-['Cinzel'] font-bold text-2xl sm:text-3xl lg:text-4xl text-[#5a090b] mt-1">
              Common Questions, Answered
            </h2>
            <p className="text-sm text-black mt-2">
              Everything you need to know about our collections and privacy policy.
            </p>
          </div>

          <div className="space-y-3">
            {faqList.map((f, i) => (
              <FaqItem key={i} question={f.q} answer={f.a} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-[#f8f4eb] border border-[#9c7224] rounded-xl overflow-hidden transition-colors">
      <button 
        onClick={() => setOpen(!open)} 
        className="w-full p-4 sm:p-5 flex items-center justify-between text-left text-sm font-bold text-[#772729] "
      >
        <span>{question}</span>
        <BiChevronDown size={18} className={`text-[#996a13] transition-transform duration-200 shrink-0 ml-3 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 text-xs text-black leading-relaxed border-t border-slate-800/80 pt-3">
          {answer}
        </div>
      )}
    </div>
  );
}
 

function SectionHeader({ kicker, title, sub }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14">
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B2844B] font-semibold">
        <span className="w-8 h-px bg-[#B2844B]" />
        {kicker}
        <span className="w-8 h-px bg-[#B2844B]" />
      </div>

      <h2 className="mt-4 text-3xl sm:text-5xl font-semibold">{title}</h2>

      {sub && <p className="mt-4 text-gray-600">{sub}</p>}
    </div>
  );
}

function CollectionsPage(){
  return(
    <main className="w-full border-t border-[#f8de9c]">

      <section
        style={{ backgroundImage: `url("/image/signature.webp")` }}
        className="relative w-full bg-cover bg-center text-center flex flex-col items-center justify-center gap-6 py-24 px-6 sm:px-10"
      >
        <div className="absolute inset-0 bg-[#4d0607]/80" />

        <div className="relative z-10 flex flex-col items-center justify-center gap-4 max-w-4xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            HOME / COLLECTIONS
          </span>
          <h1 className="font-['Cinzel'] font-bold text-3xl sm:text-5xl text-white">
            Our Jwellery
          </h1>
          <p className="text-sm sm:text-base text-[#f8de9c] max-w-2xl">
           Browse by category, by craft or by collection. Found something you love? Enquire and we will share the price and details.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#fffdf7] text-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                <div>
                  <span className="text-xs font-bold tracking-widest text-[#5a090b] uppercase">
                    SIGNATURE COLLECTIONS
                  </span>
                  <h2 className="font-['Cinzel'] font-bold text-2xl sm:text-3xl lg:text-4xl text-[#5a090b] mt-1">
                    Bridal Gold & Certified Gemstones
                  </h2>
                  <p className="text-sm text-zinc-800 mt-1.5">
                    Hallmarked gold jewellery and lab-certified gemstones crafted for timeless celebrations.
                  </p>
                </div>
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5a090b] hover:text-black"
                >
                  Explore all collections <BiChevronRight size={16} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {jewelleryCollections.slice(0, 9).map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#fdf8eb] border border-[#e6c777]/80 hover:border-[#5a090b] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                  >
                    <div className="h-44 bg-gradient-to-br from-[#fef3c7] to-[#fde68a] relative overflow-hidden">
                      <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                      <span className="absolute top-3 left-3 bg-[#5a090b] text-white text-[10px] font-bold px-2.5 py-0.5 rounded shadow">
                        {item.badge}
                      </span>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-bold text-black text-base mb-1">{item.title}</h3>
                      <span className="text-xs font-semibold text-[#5a090b] mb-2">
                        {item.purity || item.temple || item.origin}
                      </span>
                      <p className="text-xs text-zinc-800 leading-relaxed mb-6 flex-1">{item.desc}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-[#e6c777]">
                        <div>
                          <b className="text-lg font-bold text-black">
                            ₹{item.price.toLocaleString("en-IN")}
                          </b>
                          <span className="text-xs text-zinc-600 line-through ml-2">
                            ₹{item.originalPrice.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <Link
                          to="/collections"
                          className="px-3.5 py-1.5 rounded-lg bg-[#5a090b] hover:bg-black text-white font-bold text-xs transition-all"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

    </main>
  )
}

function ContactPage() {

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axiosInstance.post("/contact", formData);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: response.data.message,
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };
    const info = [
      {
        icon: BiPhone,
        t: "Phone",
        v: "+91 6207841176",
        link: "tel:+916207841176",
      },
      {
        icon: CiMail ,
        t: "Email",
        v: "sauravkr5060@gmail.com",
        link: "mailto:sauravkr5060@gmail.com",
      },
      {
        icon: BiMapPin,
        t: "Address",
        v: "Bihta,Patna,Bihar,India,801103",
        link: null,
      },
      {
        icon: FiMessageCircle,
        t: "WhatsApp",
        v: "+91 6207841176",
        link: "https://wa.me/916207841176",
      },
    ];

  return(
    <main className="w-full border-t border-[#f8de9c]"> 
      <section
        style={{ backgroundImage: `url("/image/signature.webp")` }}
        className="relative w-full bg-cover bg-center text-center flex flex-col items-center justify-center gap-6 py-24 px-6 sm:px-10"
      >
        <div className="absolute inset-0 bg-[#4d0607]/80" />

        <div className="relative z-10 flex flex-col items-center justify-center gap-4 max-w-4xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            HOME / CONTACT
          </span>
          <h1 className="font-['Cinzel'] font-bold text-3xl sm:text-5xl text-white">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#f8de9c] max-w-2xl">
            Questions about a piece, a custom design or your old gold? Talk to us — or book a private appointment at any showroom in India.
          </p>
        </div>
      </section>

      <section id="contact" className="py-20 sm:py-28 bg-[#fdfaf3] text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Contact"
          title={
            <>
              Let's{" "}
              <span className="bg-gradient-to-r from-[#B2844B] via-[#C89B5A] to-[#D8B06F] bg-clip-text text-transparent ">
                connect
              </span>
            </>
          }
        />

        <div className="grid min-w-0 lg:grid-cols-2 gap-10">
          {/* Left Side */}
          <div className="min-w-0 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              {info.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.t}
                    href={item.link || "#"}
                    target={item.t === "WhatsApp" ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className={`block min-w-0 p-5 rounded-2xl bg-white border border-gray-200 hover:border-[#B2844B] hover:shadow-lg transition-all duration-300 ${
                      item.link ? "cursor-pointer" : ""
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-[#9F6A2C] via-[#B2844B] to-[#D4AF37] flex items-center justify-center text-white">
                      <Icon size={20} />
                    </div>

                    <div className="mt-4 text-xs uppercase tracking-wide text-gray-500">
                      {item.t}
                    </div>

                    <div className="font-medium mt-1 text-sm break-words">{item.v}</div>
                  </a>
                );
              })}
            </div>

            {/* Map */}
            <div className="relative w-full overflow-hidden rounded-2xl border border-gray-200 shadow-lg aspect-[16/10]">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14397.90961083328!2d84.85767273910412!3d25.555779148229433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d55f11dd9f813%3A0x6d3ae9bae8e85ece!2sBihta%2C%20Bihar%20801103!5e0!3m2!1sen!2sin!4v1797184179504!5m2!1sen!2sin" className="absolute inset-0 h-full w-full border-0" allowFullScreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
            </div>
          </div>

          {/* Right Side Form */}
          <form
            onSubmit={handleSubmit}
            className="min-w-0 p-6 sm:p-10 rounded-3xl bg-white border border-gray-200 shadow-2xl"
          >
            <h3 className="text-2xl font-semibold">Send us a message</h3>

            <p className="text-sm text-gray-500 mt-1">
              We typically reply within 24 hours.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>

                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full h-11 rounded-lg border border-gray-300 px-3 outline-none focus:border-[#B2844B]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Phone</label>

                <input
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full h-11 rounded-lg border border-gray-300 px-3 outline-none focus:border-[#B2844B]"
                />
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label className="text-sm font-medium">Email</label>

                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full h-11 rounded-lg border border-gray-300 px-3 outline-none focus:border-[#B2844B]"
                />
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label className="text-sm font-medium">Message</label>

                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#B2844B]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full h-12 rounded-xl bg-gradient-to-r from-[#9F6A2C] via-[#B2844B] to-[#D4AF37] text-white font-medium shadow-xl hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}

              <BsArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
    </main>
  )
}

function BlogPage() {
  const [selectedTag, setSelectedTag] = useState("All");
  const [activePost, setActivePost] = useState(null);

  const posts = [
    {
      id: 1,
      tag: 'BUYING GUIDE',
      title: 'How to Choose Hallmarked Gold Jewellery',
      snippet: 'Learn what a BIS hallmark means and which details to check before you buy gold jewellery.',
      date: 'December 10, 2026',
      readTime: '6 min read',
      author: 'Grownidhi Jewellery Team',
      content: 'Before buying gold jewellery, check for the BIS hallmark and verify the purity mark, usually shown as 22K916 or 18K750. Ask for an itemised bill that clearly lists the net gold weight, making charges, and applicable taxes. Keep the bill and hallmark details safely for future repairs or exchange.'
    },
    {
      id: 2,
      tag: 'GEMSTONE CARE',
      title: 'Simple Ways to Care for Your Gemstone Jewellery',
      snippet: 'A few gentle habits can help preserve the finish and beauty of your favourite gemstone pieces.',
      date: 'December 5, 2026',
      readTime: '8 min read',
      author: 'Grownidhi Jewellery Team',
      content: 'Store gemstone jewellery separately in a soft pouch to prevent scratches. Keep it away from perfumes, hairspray, and household cleaners, and remove it before swimming or strenuous activity. For cleaning, use a soft cloth and follow the care instructions for that specific stone and setting.'
    },
    {
      id: 3,
      tag: 'BRIDAL STYLE',
      title: 'A Guide to Building Your Bridal Jewellery Set',
      snippet: 'Balance heirloom-worthy statement pieces with comfortable designs you can wear again.',
      date: 'November 28, 2026',
      readTime: '5 min read',
      author: 'Grownidhi Jewellery Team',
      content: 'Start with the outfits and occasions you have planned, then choose one statement piece as the focus for each look. Consider the neckline, colour, and weight of each outfit when selecting necklaces, earrings, and bangles. Mixing statement designs with lighter, versatile pieces makes your bridal set easier to wear beyond the wedding day.'
    }
  ];
  const tags = ["All", ...new Set(posts.map((post) => post.tag))];
  const filteredPosts = selectedTag === "All"
    ? posts
    : posts.filter((post) => post.tag === selectedTag);

  return (
    <main className="w-full border-t border-[#f8de9c]">
      <section
        style={{ backgroundImage: `url("/image/signature.webp")` }}
        className="relative w-full bg-cover bg-center text-center flex flex-col items-center justify-center gap-6 py-24 px-6 sm:px-10"
      >
        <div className="absolute inset-0 bg-[#4d0607]/80" />

        <div className="relative z-10 flex flex-col items-center justify-center gap-4 max-w-4xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            HOME / BLOG
          </span>
          <h1 className="font-['Cinzel'] font-bold text-3xl sm:text-5xl text-white">
            The Finest Heritage
          </h1>
          <p className="text-sm sm:text-base text-[#f8de9c] max-w-2xl">
            Buying guides, styling ideas and stories from 158 years at the jeweller’s bench          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#fdf8eb] text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold tracking-widest text-[#5a090b] uppercase">
              GROWNIDHI JOURNAL
            </span>
            <h2 className="font-['Cinzel'] font-bold text-3xl sm:text-4xl text-[#5a090b] mt-1">
              Jewellery Insights & Heritage Knowledge
            </h2>
            <p className="text-sm text-zinc-800 mt-2">
              Make informed decisions with practical guides from our master karigars, gemologists, and bridal stylists.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all border ${
                  selectedTag === tag
                    ? "bg-[#5a090b] text-white border-[#5a090b] shadow"
                    : "bg-[#fffdf7] text-black border-[#e6c777] hover:border-[#5a090b] hover:text-[#5a090b]"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Blog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPosts.map((p) => (
              <article
                key={p.id}
                className="bg-[#fffdf7] border border-[#e6c777] hover:border-[#5a090b] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold tracking-wider text-white bg-[#5a090b] px-2.5 py-1 rounded">
                      {p.tag}
                    </span>
                    <span className="text-[11px] font-medium text-zinc-700">{p.date}</span>
                  </div>

                  <h3 className="font-['Cinzel'] font-bold text-black text-lg mb-2.5 leading-snug">
                    {p.title}
                  </h3>

                  <p className="text-xs text-zinc-800 leading-relaxed mb-6">{p.snippet}</p>
                </div>

                <div>
                  <button
                    onClick={() => setActivePost(p)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5a090b] hover:text-black mb-4 transition-colors"
                  >
                    Read Full Article <BiChevronRight size={16} />
                  </button>

                  <div className="flex items-center justify-between text-[11px] font-medium text-black pt-3 border-t border-[#e6c777]">
                    <span>✍️ {p.author}</span>
                    <span className="text-[#5a090b] font-semibold">⏱ {p.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Consultation CTA */}
          <div className="mt-16 bg-[#fffdf7] border-2 border-[#e6c777] rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#5a090b] uppercase">
                PERSONALIZED ASSISTANCE
              </span>
              <h3 className="font-['Cinzel'] font-bold text-2xl text-black mt-1">
                Planning a Bridal Trousseau or Custom Piece?
              </h3>
              <p className="text-sm text-zinc-800 mt-1">
                Speak directly with our jewellery specialists for purity details, weight estimates, and custom designs.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 px-6 py-3 rounded-xl bg-[#5a090b] hover:bg-black text-white font-bold text-sm transition-all shadow-md"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          onClick={() => setActivePost(null)}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#fffdf7] border-2 border-[#e6c777] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative"
          >
            <button
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#fdf8eb] border border-[#e6c777] text-black hover:bg-[#5a090b] hover:text-white flex items-center justify-center transition-colors"
            >
              <BiX size={20} />
            </button>

            <span className="text-[10px] font-bold tracking-wider text-white bg-[#5a090b] px-2.5 py-1 rounded inline-block mb-3">
              {activePost.tag}
            </span>

            <h3 className="font-['Cinzel'] font-bold text-2xl text-black leading-snug mb-2">
              {activePost.title}
            </h3>

            <div className="flex items-center gap-4 text-xs text-zinc-700 mb-5 pb-3 border-b border-[#e6c777]">
              <span>By <strong className="text-black">{activePost.author}</strong></span>
              <span>•</span>
              <span>{activePost.date}</span>
              <span>•</span>
              <span className="text-[#5a090b] font-semibold">{activePost.readTime}</span>
            </div>

            <p className="text-sm text-black leading-relaxed mb-6">{activePost.content}</p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setActivePost(null)}
                className="px-4 py-2 rounded-lg border border-[#e6c777] text-black text-xs font-bold hover:border-[#5a090b]"
              >
                Close
              </button>
              <Link
                to="/contact"
                className="px-4 py-2 rounded-lg bg-[#5a090b] hover:bg-black text-white text-xs font-bold transition-colors"
              >
                Ask Our Expert
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function AboutPage() {
  return (
    <main className="w-full border-t border-[#f8de9c]">
      {/* Full-width Hero Banner with Background Image */}
      <section
        style={{ backgroundImage: `url("/image/hero.webp")` }}
        className="relative w-full bg-cover bg-center text-center flex flex-col items-center justify-center gap-6 py-24 px-6 sm:px-10"
      >
        <div className="absolute inset-0 bg-[#4d0607]/80" />

        <div className="relative z-10 flex flex-col items-center justify-center gap-4 max-w-4xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            HOME / ABOUT
          </span>
          <h1 className="font-['Cinzel'] font-bold text-3xl sm:text-5xl text-white">
            Our Heritage
          </h1>
          <p className="text-sm sm:text-base text-[#f8de9c] max-w-2xl">
            Royal, magnificent and pure — eight generations of jewellery-making that began in Ratangarh in 1868.
          </p>
        </div>
      </section>

      <section className="bg-[#fdf8eb] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative">
            <img
              src="/image/signature.webp"
              alt="Traditional gold and gemstone necklace, crafted for special occasions"
              className="h-[320px] w-full rounded-3xl object-cover shadow-xl sm:h-[440px]"
            />
            <div className="absolute -bottom-5 right-4 rounded-2xl border border-[#e6c777] bg-[#5a090b] px-5 py-3 text-white shadow-lg sm:right-8">
              <span className="block font-['Cinzel'] text-lg font-bold text-[#e6c777]">Made to be treasured</span>
              <span className="text-xs text-white/80">Tradition in every detail</span>
            </div>
          </div>

          <div className="pt-4 lg:pt-0">
            <span className="text-xs font-bold tracking-[0.2em] text-[#996a13] uppercase">
              Our story & craftsmanship
            </span>
            <h2 className="mt-3 font-['Cinzel'] text-3xl font-bold leading-tight text-[#4d0607] sm:text-4xl">
              Jewellery that carries your story forward.
            </h2>
            <p className="mt-5 text-sm leading-7 text-zinc-700 sm:text-base">
              Fine jewellery marks the moments and people we hold close. At Grownidhi, we bring heritage-inspired design together with careful craftsmanship, so every piece feels meaningful today and treasured for years to come.
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-700 sm:text-base">
              We believe choosing jewellery should feel as special as wearing it—with clear purity details, thoughtful guidance, and designs made for celebrations big and small.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#e6c777] bg-white/70 p-4">
                <span className="text-xl" aria-hidden="true">🛡️</span>
                <h3 className="mt-2 text-xs font-bold text-[#4d0607]">Purity you can trust</h3>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-600">Hallmark details shared with care.</p>
              </div>
              <div className="rounded-xl border border-[#e6c777] bg-white/70 p-4">
                <span className="text-xl" aria-hidden="true">✨</span>
                <h3 className="mt-2 text-xs font-bold text-[#4d0607]">Thoughtful craft</h3>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-600">Designs inspired by lasting traditions.</p>
              </div>
              <div className="rounded-xl border border-[#e6c777] bg-white/70 p-4">
                <span className="text-xl" aria-hidden="true">💛</span>
                <h3 className="mt-2 text-xs font-bold text-[#4d0607]">Clear guidance</h3>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-600">Help to find a piece that feels right.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Yahan apna axiosInstance.post("/login", formData) lagayein
      Swal.fire({
        icon: "success",
        title: "Welcome Back!",
        text: "Signed in to Grownidhi Jewellery successfully.",
        confirmButtonColor: "#D4AF37",
      });
      navigate("/");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.response?.data?.message || "Invalid email or password",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side: Burgundy & Gold Brand Panel */}
      <div className="bg-gradient-to-br from-[#5a090b] via-[#690c10] to-[#3d0507] text-white p-8 sm:p-14 lg:p-16 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#D4AF37]/30">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />

        {/* Logo Header */}
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3 bg-[#4d0607] border border-[#D4AF37]/50 px-4 py-2.5 rounded-xl">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#9F6A2C] via-[#D4AF37] to-[#f8de9c] text-black font-['Cinzel'] font-bold flex items-center justify-center text-lg">
              G
            </span>
            <div>
              <span className="font-['Cinzel'] font-bold text-lg text-[#D4AF37] block leading-none">
                Grownidhi
              </span>
              <span className="text-[9px] tracking-[0.2em] text-amber-200/80 uppercase">
                Fine Gold & Diamonds
              </span>
            </div>
          </Link>
        </div>

        {/* Main Brand Pitch */}
        <div className="relative z-10 my-12 lg:my-0 max-w-md">
          <h1 className="font-['Cinzel'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight text-white">
            Every ornament, <span className="text-[#D4AF37]">hallmarked.</span> Every heirloom, <span className="text-[#f8de9c]">timeless.</span>
          </h1>

          <p className="text-sm text-zinc-300 mt-4 leading-relaxed">
            Track your custom bridal orders, saved wishlists, gold rate alerts, and BIS certification records — all in one private vault.
          </p>

          <div className="mt-8 space-y-3.5 text-sm text-amber-100">
            <div className="flex items-center gap-3">
              <SiHeadlessui size={18} className="text-[#D4AF37] shrink-0" />
              <span>100% BIS Hallmarked 22K & 18K Purity Guarantee</span>
            </div>
            <div className="flex items-center gap-3">
              <GiSparkles size={18} className="text-[#D4AF37] shrink-0" />
              <span>Personalised Bridal & Live Styling Consultations</span>
            </div>
          </div>
        </div>

        {/* Footer Copyright */}
        <div className="relative z-10 text-xs text-[#f8de9c]/75">
          © 2026 Grownidhi Jewellers. All rights reserved.
        </div>
      </div>

      {/* Right Side: Light Yellow Form Panel */}
      <div className="bg-[#fdf8eb] text-black flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <h2 className="font-['Cinzel'] font-bold text-2xl sm:text-3xl text-black">
            Welcome back
          </h2>
          <p className="text-sm text-zinc-700 mt-1">
            Sign in to access your Grownidhi jewellery vault
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-black">
                Email
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full h-11 rounded-xl bg-white border border-[#D4AF37]/60 px-3.5 text-sm text-black placeholder:text-zinc-400 outline-none focus:border-black transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-black">
                Password
              </label>
              <div className="relative">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full h-11 rounded-xl bg-white border border-[#D4AF37]/60 px-3.5 pr-10 text-sm text-black placeholder:text-zinc-400 outline-none focus:border-black transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-black"
                >
                  {showPassword ? <EyeOff size={18} /> : <BsEyeFill size={18} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-[#9F6A2C] hover:text-black transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-[#9F6A2C] via-[#D4AF37] to-[#e6c777] hover:from-black hover:to-black text-black hover:text-[#D4AF37] font-bold text-sm shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? "Signing in..." : "Sign in"}
              <FaArrowRight size={16} />
            </button>
          </form>

          <p className="text-center text-sm text-zinc-700 mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="font-bold text-black underline decoration-[#D4AF37] decoration-2 hover:text-[#9F6A2C]">
              Register
            </Link>
          </p>

          <div className="relative my-6 flex items-center justify-center">
            <span className="border-t border-[#D4AF37]/40 w-full" />
            <span className="bg-[#fdf8eb] px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-600 shrink-0">
              OR CONTINUE WITH
            </span>
            <span className="border-t border-[#D4AF37]/40 w-full" />
          </div>

          <button
            type="button"
            className="w-full h-11 rounded-xl bg-white border border-[#D4AF37]/60 hover:border-black text-black font-semibold text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-4 h-4"
            />
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
}

function RegisterPage() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return SiWalkman.fire({
        icon: "warning",
        title: "Password Mismatch",
        text: "Password aur Confirm Password same hone chahiye.",
      });
    }

    setLoading(true);
    try {
      // Yahan apna axiosInstance.post("/register", formData) lagayein
      SiWalkman.fire({
        icon: "success",
        title: "Account Created!",
        text: "Welcome to Grownidhi Fine Jewellery.",
        confirmButtonColor: "#D4AF37",
      });
      navigate("/login");
    } catch (error) {
      SiWalkman.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side: Burgundy & Gold Brand Panel */}
      <div className="bg-gradient-to-br from-[#5a090b] via-[#690c10] to-[#3d0507] text-white p-8 sm:p-14 lg:p-16 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#D4AF37]/30">
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />

        {/* Logo + Tagline */}
        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <Link to="/" className="inline-flex items-center gap-3 bg-[#4d0607] border border-[#D4AF37]/50 px-4 py-2.5 rounded-xl">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#9F6A2C] via-[#D4AF37] to-[#f8de9c] text-black font-['Cinzel'] font-bold flex items-center justify-center text-lg">
              G
            </span>
            <div>
              <span className="font-['Cinzel'] font-bold text-lg text-[#D4AF37] block leading-none">
                Grownidhi
              </span>
              <span className="text-[9px] tracking-[0.2em] text-amber-200/80 uppercase">
                Fine Gold & Diamonds
              </span>
            </div>
          </Link>
          <span className="text-xs font-semibold text-[#f8de9c] border border-[#D4AF37]/30 px-3 py-1 rounded-full">
            Heritage Jewellery Concierge
          </span>
        </div>

        {/* Main Pitch */}
        <div className="relative z-10 my-12 lg:my-0 max-w-md">
          <h1 className="font-['Cinzel'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight text-white">
            Create your account and start <span className="text-[#D4AF37]">curating</span> your collection.
          </h1>

          <p className="text-sm text-zinc-300 mt-4 leading-relaxed">
            Bridal chokers, certified solitaire rings, 24K gold coins, and bespoke custom orders — all managed in one place.
          </p>

          <div className="mt-8 space-y-3.5 text-sm text-amber-100">
            <div className="flex items-center gap-3">
              <BsShieldCheck size={18} className="text-[#D4AF37] shrink-0" />
              <span>Verified HUID & IGI/GIA Certificate Vault</span>
            </div>
            <div className="flex items-center gap-3">
              <GiSparkles size={18} className="text-[#D4AF37] shrink-0" />
              <span>Priority access to festive & bridal previews</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-[#f8de9c]/75">
          © 2026 Grownidhi Jewellers. Crafted with trust.
        </div>
      </div>

      {/* Right Side: Light Yellow Register Form */}
      <div className="bg-[#fdf8eb] text-black flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <h2 className="font-['Cinzel'] font-bold text-2xl sm:text-3xl text-black">
            Create Account
          </h2>
          <p className="text-sm text-zinc-700 mt-1">
            Register to explore exclusive collections & live sessions
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-black">
                Full Name
              </label>
              <input
                required
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Saurav Kumar"
                className="w-full h-11 rounded-xl bg-white border border-[#D4AF37]/60 px-3.5 text-sm text-black placeholder:text-zinc-400 outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-black">
                Email
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full h-11 rounded-xl bg-white border border-[#D4AF37]/60 px-3.5 text-sm text-black placeholder:text-zinc-400 outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-black">
                Phone
              </label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full h-11 rounded-xl bg-white border border-[#D4AF37]/60 px-3.5 text-sm text-black placeholder:text-zinc-400 outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-black">
                Password
              </label>
              <div className="relative">
                <input
                  required
                  minLength={8}
                  type={showPass ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  className="w-full h-11 rounded-xl bg-white border border-[#D4AF37]/60 px-3.5 pr-10 text-sm text-black placeholder:text-zinc-400 outline-none focus:border-black"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-black"
                >
                  {showPass ? <EyeOff size={18} /> : <BsEyeFill size={18} />}
                </button>
              </div>
              <p className="text-[11px] text-zinc-600">
                At least 8 characters, with a letter and a number
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-black">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  required
                  type={showConfirmPass ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  className="w-full h-11 rounded-xl bg-white border border-[#D4AF37]/60 px-3.5 pr-10 text-sm text-black placeholder:text-zinc-400 outline-none focus:border-black"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPass(!showConfirmPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-black"
                >
                  {showConfirmPass ? <EyeOff size={18} /> : <BsEyeFill size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full h-11 rounded-xl bg-gradient-to-r from-[#9F6A2C] via-[#D4AF37] to-[#e6c777] hover:from-black hover:to-black text-black hover:text-[#D4AF37] font-bold text-sm shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? "Creating Account..." : "Create Account"}
              <FaArrowRight size={16} />
            </button>
          </form>

          <p className="text-center text-sm text-zinc-700 mt-5">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-black underline decoration-[#D4AF37] decoration-2 hover:text-[#9F6A2C]">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
   <div className="bg-[#f9f3e6] min-h-screen flex flex-col  text-slate-100 font-['Plus_Jakarta_Sans'] w-full overflow-x-hidden">

        <Navbar />
        <div className="flex-1">
            <Routes>
              <Route 
                path="/" 
                element={
                  <HomePage  />
                } 
              />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collection" element={<CollectionsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* <Route 
                path="/astrologers" 
                element={
                  <AstrologersPage 
                    onChat={handleOpenChat} 
                    onCall={handleOpenCall} 
                    onSelectBio={handleSelectBio}
                  />
                } 
              />
              <Route 
                path="/live" 
                element={
                  <LivePage 
                    onWatchLive={handleOpenLive}
                  />
                } 
              /> */}
              {/* <Route path="/kundli" element={<KundliPage />} />
              <Route path="/kundli-matching" element={<KundliMatchingPage />} />
              <Route path="/horoscope" element={<HoroscopePage />} />
              <Route path="/tarot" element={<TarotPage />} />
              <Route path="/astromall" element={<AstromallPage onBookPooja={handleBookPooja} />} />
              <Route path="/panchang" element={<PanchangPage />} />
              <Route path="/calculators" element={<CalculatorsPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<LegalPage title="Privacy Policy" />} />
              <Route path="/terms" element={<LegalPage title="Terms & Conditions" />} />
              <Route path="*" element={<HomePage onChat={handleOpenChat} onCall={handleOpenCall} onWatchLive={handleOpenLive} onSelectBio={handleSelectBio} />} /> */}
            </Routes>
          </div>

        <Footer />
    

   </div> 
    
    
  )
}
