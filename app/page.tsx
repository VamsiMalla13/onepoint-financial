"use client";

/* =====================================================
 🚀 ONE POINT FINANCIAL & TAX SERVICES
 PREMIUM FINTECH FINAL VERSION — FIXED BUILD
===================================================== */

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ChevronDown, X, Menu } from "lucide-react";
import { servicesConfig } from "@/config/servicesConfig";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import CategoryBar from "@/components/CategoryBar";




/* =====================================================
 ⭐ ICON IMAGE MAP
===================================================== */
const imageMap: any = {
  Health: "https://img.icons8.com/fluency/96/heart-with-pulse.png",
  Life: "https://img.icons8.com/fluency/96/family.png",
  Term: "https://img.icons8.com/fluency/96/shield.png",
  Vehicle: "https://img.icons8.com/fluency/96/car.png",

  Personal: "https://img.icons8.com/fluency/96/money-transfer.png",
  Home: "https://img.icons8.com/fluency/96/cottage.png",
  Business: "https://img.icons8.com/fluency/96/briefcase.png",
  Education: "https://img.icons8.com/fluency/96/graduation-cap.png",
  Car: "https://img.icons8.com/fluency/96/sedan.png",
  Gold: "https://img.icons8.com/fluency/96/gold-bars.png",

  ITR: "https://img.icons8.com/fluency/96/tax.png",
  GST: "https://img.icons8.com/fluency/96/document.png",
  Accounting: "https://img.icons8.com/fluency/96/calculator.png",
  Tax: "https://img.icons8.com/fluency/96/inspection.png",

  Cashback: "https://img.icons8.com/fluency/96/bank-card-back-side.png",
  Travel: "https://img.icons8.com/fluency/96/airplane-take-off.png",
  BusinessCards: "https://img.icons8.com/fluency/96/bank-card-back-side.png",
  Lifetime: "https://img.icons8.com/fluency/96/bank-card-back-side.png",

  Private: "https://img.icons8.com/fluency/96/company.png",
  LLP: "https://img.icons8.com/fluency/96/organization.png",
  OPC: "https://img.icons8.com/fluency/96/company.png",
  Partnership: "https://img.icons8.com/fluency/96/handshake.png",
  NGO: "https://img.icons8.com/fluency/96/handshake.png",
  Trademark: "https://img.icons8.com/fluency/96/trademark.png",

  SIP: "https://img.icons8.com/fluency/96/combo-chart.png",
  Mutual: "https://img.icons8.com/fluency/96/stocks-growth.png",
  ELSS: "https://img.icons8.com/fluency/96/percentage.png",
  Retirement: "https://img.icons8.com/fluency/96/old-man.png",
  Real: "https://img.icons8.com/fluency/96/real-estate.png",

  Website: "https://img.icons8.com/fluency/96/source-code.png",
  SEO: "https://img.icons8.com/fluency/96/search.png",
  Google: "https://img.icons8.com/fluency/96/google-logo.png",
  Meta: "https://img.icons8.com/fluency/96/facebook-new.png",
  Social: "https://img.icons8.com/fluency/96/share.png",
  Data: "https://img.icons8.com/fluency/96/combo-chart--v1.png",
  AI: "https://img.icons8.com/fluency/96/chatbot.png",
};

/* =====================================================
 ⭐ DISCOUNT LABELS
===================================================== */
const discountMap: any = {
  Health: "Upto 25% Discount",
  Life: "In-built Life Cover",
  Term: "Upto 15% Discount",
  Vehicle: "Lowest Price Guarantee",
  Personal: "Low Interest",
  Gold: "Instant Approval",
  SIP: "Upto 6.9% Returns",
  Mutual: "Top Funds",
};




/* =====================================================
 ⭐ POLICYBAZAAR STYLE AUTO BANNER
===================================================== */
function BannerCarousel() {
  const banners = [
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200&auto=format&fit=crop",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 mt-4">

      <div className="relative overflow-hidden rounded-2xl shadow-lg">

        {/* Banner Image */}
        <motion.img
          key={index}
          src={banners[index]}
          className="w-full h-[180px] md:h-[260px] object-cover"
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Hero Text */}
        <div className="absolute left-6 md:left-10 top-6 md:top-10 text-white max-w-md">

          <h2 className="text-xl md:text-3xl font-bold leading-snug">
            Find the Right Financial Solution
          </h2>

          <p className="text-sm opacity-90 mt-2">
            Loans • Insurance • GST • Investments
          </p>

        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_: any, i: number) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i === index ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>

      </div>

    </div>
  );
}

/* =====================================================
 ⭐ MAIN APP
===================================================== */
export default function OnePointFinancialProApp() {
  const [selectedService, setSelectedService] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const [activeIcon, setActiveIcon] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState("");
  const [search, setSearch] = useState("");
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [startFloating, setStartFloating] = useState(false);
  const [showLeadPopup, setShowLeadPopup] = useState(false);

  useEffect(() => {

    const today = new Date().toDateString();
    const popupShown = localStorage.getItem("leadPopupShown");
  
    if (popupShown !== today) {
  
      const timer = setTimeout(() => {
        setShowLeadPopup(true);
        localStorage.setItem("leadPopupShown", today);
      }, 15000);
  
      return () => clearTimeout(timer);
    }
  
  }, []);

  useEffect(() => {

    const handleExit = (e:any) => {
  
      const popupShown = localStorage.getItem("leadPopupShown");
  
      if (e.clientY <= 0 && !popupShown) {
  
        setShowLeadPopup(true);
  
        localStorage.setItem(
          "leadPopupShown",
          new Date().toDateString()
        );
  
      }
  
    };
  
    window.addEventListener("mouseout", handleExit);
  
    return () => window.removeEventListener("mouseout", handleExit);
  
  }, []);

  

  const services = [
    { category: "Insurance", subServices: ["Health Insurance","Life Insurance","Term Insurance","Vehicle Insurance"] },
    { category: "Loans", subServices: ["Personal Loan","Home Loan","Business Loan","Education Loan","Car Loan","Gold Loan"] },
    { category: "GST & Accounting", subServices: ["ITR Filing","GST Registration","GST Returns","Accounting & Audit","Tax Notice Support"] },
    { category: "Credit Cards", subServices: ["Cashback Cards","Travel Cards","Business Cards","Lifetime Free Cards"] },
    { category: "Company Registration", subServices: ["Private Limited Company","LLP Registration","OPC Registration","Partnership Registration","NGO Registration","Trademark Registration"] },
    { category: "Investments", subServices: ["SIP","Mutual Funds","ELSS","Retirement Planning","Real Estate Investment"] },
    { category: "Digital Marketing", subServices: ["Website Development","SEO","Google Ads","Meta Ads","Social Media Marketing","Data Analysis","AI Implementation"] },
  ];


  const openDialog = (sub: string) => {
    setSelectedService(sub);
    setShowDialog(true);
    setActiveIcon(sub.replaceAll(" ", "-"));
  };

  const submitToWhatsApp = () => {
    if (!phone) return;
    const message = `Hello, I am interested in ${selectedService}. Name: ${name}, Phone: ${phone}`;
    const url = `https://wa.me/917893450503?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const captureLead = (phone: string) => {

    if(phone.length !== 10) return;
  
    const lead = {
      phone,
      service: selectedService || "Unknown",
      source: "website",
      time: new Date().toISOString()
    };
  
    const existing = JSON.parse(localStorage.getItem("leads") || "[]");
  
    existing.push(lead);
  
    localStorage.setItem("leads", JSON.stringify(existing));
  
  };

  const router = useRouter();

  const synonymMap: Record<string, string[]> = {
    tax: ["gst", "itr", "tax filing", "income tax"],
    loan: ["finance", "borrow", "money"],
    insurance: ["policy", "coverage"],
    website: ["web development", "site"],
    marketing: ["seo", "ads", "promotion"]
  };

  /* ⭐ AUTO SERVICES FROM CONFIG */
  const autoServices = Object.entries(servicesConfig).reduce(
    (acc: any, [slug, service]: any) => {
      if (!acc[service.category]) {
        acc[service.category] = [];
      }

      acc[service.category].push({
        name: service.title,
        slug,
        icon: service.icon,
        category: service.category,
        keywords: service.keywords || [],
      });

      return acc;
    },
    {}
  );

  const normalize = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9 ]/g, "");

  const expandQuery = (query: string) => {

    const words = query.split(" ");

    let expanded: string[] = [...words];

    words.forEach((word) => {

      if (synonymMap[word]) {
        expanded = [...expanded, ...synonymMap[word]];
      }

    });

    return expanded;

  };

  const allServices = Object.values(autoServices).flatMap((g:any)=>g);

  const expandedQuery = expandQuery(normalize(search));
  
  const searchResults = allServices
    .map((service:any)=>{
  
      let score = 0;
  
      expandedQuery.forEach((word)=>{
  
        if(normalize(service.name).includes(word)) score += 5;
  
        if(service.keywords?.some((k:string)=>
          normalize(k).includes(word)
        )) score += 3;
  
      });
  
      return { ...service, score };
  
    })
    .filter((s:any)=>s.score > 0)
    .sort((a:any,b:any)=>b.score - a.score);
  
  /* GROUP RESULTS BY CATEGORY */
  const groupedResults = searchResults.reduce((acc: any, service: any) => {
    const category = service.category || "Other";
  
    if (!acc[category]) {
      acc[category] = [];
    }
  
    acc[category].push(service);
  
    return acc;
  }, {});

  const flatResults = Object.values(groupedResults).flat() as any[];

  const scrollToService = (slug: string) => {
    const el = document.getElementById(slug);

    if (el) {
     const yOffset = -120;
     const y =
      el.getBoundingClientRect().top +
      window.pageYOffset +
      yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
    });
  }

  setSearch("");
};

  const searchRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {

    const handleClickOutside = (event:any) => {
  
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearch("");
      }
  
    };
  
    document.addEventListener("mousedown", handleClickOutside);
  
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafc] via-white to-red-50 text-slate-900">
      <Header toggleMenu={() => setMobileMenu(true)} />
      <CategoryBar
        services={services}
        setActiveIcon={setActiveIcon}
      />
      <BannerCarousel />

      {/* ⭐ MOBILE DRAWER MENU (FIXED) */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div className="fixed inset-0 z-50 flex">
            <motion.div
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              className="w-72 bg-white h-full shadow-xl p-4 overflow-y-auto"
            >
              <button onClick={() => setMobileMenu(false)} className="mb-4 text-gray-700 hover:text-black">
                <X  size={22} />
              </button>

              {services.map((service: any, idx: number) => (
                <div key={idx} className="mb-4">
                  <button
                    className="font-semibold w-full text-left"
                    onClick={() =>
                      setExpandedCategory(
                        expandedCategory === service.category ? "" : service.category
                      )
                    }
                  >
                    <div className="flex justify-between items-center">
                      {service.category}
                      <ChevronDown size={14}
                        className={`transition ${
                          expandedCategory === service.category ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {expandedCategory === service.category && (
                    <div className="ml-3 mt-1">
                      {service.subServices.map((sub: string, i: number) => (
                        <p
                          key={i}
                          onClick={() => {
                            const slug = sub.toLowerCase().replaceAll(" ", "-");
                            router.push(`/service/${slug}`);
                            setMobileMenu(false);
                          }}
                          className="text-xs py-1 cursor-pointer hover:text-red-600"
                        >
                          {sub}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>

            <div className="flex-1 bg-black/40" onClick={() => setMobileMenu(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ⭐ SMART SEARCH */}
      <div  ref={searchRef} className="max-w-6xl mx-auto px-4 md:px-6 mt-6 relative">

      <input
        placeholder="Search loans, insurance, GST..."
        value={search}

        onChange={(e) => {
          setSearch(e.target.value);
          setHighlightIndex(0);
        }}

        onKeyDown={(e) => {

          if (e.key === "ArrowDown") {
            e.preventDefault();
            setHighlightIndex((prev) =>
              Math.min(prev + 1, flatResults.length - 1)
            );
          }

          if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlightIndex((prev) =>
              Math.max(prev - 1, 0)
            );
          }

          if (e.key === "Enter" && flatResults.length > 0) {
            const selected = flatResults[highlightIndex];

            if (selected) {
              scrollToService(selected.slug);
            }
          }

        }}

        className="w-full border border-slate-200 rounded-2xl px-4 py-3 shadow-sm focus:ring-2 focus:ring-red-500 outline-none"
      />

      {!search && (
        <div className="flex gap-3 text-xs text-slate-500 mt-2 flex-wrap">

          <span className="text-slate-400">Popular:</span>

          <span
            onClick={() => scrollToService("health-insurance")}
            className="cursor-pointer hover:text-red-600"
          >
            Health Insurance
          </span>

          <span
            onClick={() => scrollToService("personal-loan")}
            className="cursor-pointer hover:text-red-600"
          >
            Personal Loan
          </span>

          <span
            onClick={() => scrollToService("gst-registration")}
            className="cursor-pointer hover:text-red-600"
          >
            GST Registration
          </span>

        </div>
      )}
        {search && (
          <div className="absolute w-full bg-white shadow-xl rounded-xl mt-2 border z-40 max-h-80 overflow-y-auto">

            {Object.entries(groupedResults).map(([category, services]: any) => (
              <div key={category}>

                <div className="px-4 py-1 text-xs text-gray-400 font-semibold bg-gray-50">
                  {category}
                </div>

                {services.map((service: any) => {

                  const globalIndex = flatResults.findIndex(
                    (s: any) => s.slug === service.slug
                  );

                  return (
                    <div
                      key={service.slug}
                      onClick={() => scrollToService(service.slug)}
                      className={`flex items-center gap-3 px-4 py-2 text-sm cursor-pointer
                      ${
                        highlightIndex === globalIndex
                          ? "bg-red-50"
                          : "hover:bg-red-50"
                      }`}
                    >

                      <img
                        src={imageMap[service.icon]}
                        className="w-5 h-5"
                      />

                      <span>{service.name}</span>

                    </div>
                  );

                })}

              </div>
            ))}

            {searchResults.length === 0 && (
              <div className="px-4 py-2 text-sm text-gray-400">
                No services found
              </div>
            )}



          </div>
        )}

      </div>

      {/* ⭐ ICON GRID */}
      <section className="px-4 md:px-6 py-6 max-w-6xl mx-auto">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-slate-100 p-6">

          {Object.entries(autoServices).map(([category, items]: any, idx: number) => (
            <div key={idx} className="mb-10">
              <h3 className="text-base font-semibold text-slate-700 mb-6 border-b pb-2">
                {category}
              </h3>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
              {items
              .map((sub: any, i: number) => {
                  const id = sub.slug;
                  const key = sub.icon;
                  const promo = discountMap[key];
                  const isActive = activeIcon === id;

                  return (
                    <motion.div
                      key={i}
                      id={id}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => router.push(`/service/${sub.slug}`)}
                      className="flex flex-col items-center text-center cursor-pointer group"
                    >
                      <div className="w-24 rounded-2xl overflow-hidden border border-white/40 bg-white/80 backdrop-blur-xl shadow-md hover:shadow-xl hover:-translate-y-2 hover:border-red-200 transition-all duration-300">
                        {promo && (
                          <div className="h-5 text-[10px] flex items-center justify-center bg-green-200 text-green-900 px-1 truncate">
                            {promo}
                          </div>
                        )}

                        <div
                          className={`h-20 flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                            isActive ? "bg-red-100" : "bg-gradient-to-br from-red-50 to-white"
                          }`}
                        >
                          <img
                            src={imageMap[key]}
                            className="w-10 h-10 object-contain"
                          />
                        </div>
                      </div>

                      <p className="text-[12px] font-medium text-slate-600 mt-2 max-w-[90px] leading-tight">
                        {sub.name}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ⭐ FINANCIAL TOOLS */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pb-10">

      <div className="bg-white rounded-3xl shadow-lg border p-6">

        <h3 className="text-lg font-semibold mb-6 text-center">
          Try Our Financial Tools
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          <div
            onClick={() => router.push("/calculators/emi")}
            className="cursor-pointer bg-red-50 rounded-xl p-5 hover:shadow-md transition"
          >
            <p className="text-2xl mb-2">💰</p>
            <p className="text-sm font-semibold">EMI Calculator</p>
          </div>

          <div
            onClick={() => router.push("/calculators/sip")}
            className="cursor-pointer bg-red-50 rounded-xl p-5 hover:shadow-md transition"
          >
            <p className="text-2xl mb-2">📈</p>
            <p className="text-sm font-semibold">SIP Calculator</p>
          </div>

          <div
            onClick={() => router.push("/calculators/income-tax")}
            className="cursor-pointer bg-red-50 rounded-xl p-5 hover:shadow-md transition"
          >
            <p className="text-2xl mb-2">🧾</p>
            <p className="text-sm font-semibold">Tax Calculator</p>
          </div>

          <div
            onClick={() => router.push("/calculators/gst")}
            className="cursor-pointer bg-red-50 rounded-xl p-5 hover:shadow-md transition"
          >
            <p className="text-2xl mb-2">🏢</p>
            <p className="text-sm font-semibold">GST Calculator</p>
          </div>

        </div>

      </div>

      </section>

      {/* ⭐ TRUST SECTION */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pb-10">
        <div className="bg-white rounded-3xl shadow-lg border p-6">
          <h3 className="text-lg font-semibold mb-4 text-center">
              Trusted Financial Experts
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-red-600">1000+</p>
                <p className="text-xs text-slate-500">Clients Served</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">8+ Years</p>
              <p className="text-xs text-slate-500">Industry Experience</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">50+</p>
              <p className="text-xs text-slate-500">Banking Partners</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">4.9★</p>
              <p className="text-xs text-slate-500">Client Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* ⭐ WHY CHOOSE US */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pb-10">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            "Lowest Interest Partners",
            "Certified Tax Experts",
            "Fast Loan Approval",
            "Dedicated Advisor Support",
          ].map((item, i) => (
            <div key={i} className="bg-white border rounded-2xl p-5 text-center shadow-sm">
              <p className="text-sm font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ⭐ TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pb-12">
        <h3 className="text-lg font-semibold mb-4 text-center">
          What Our Clients Say
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Rahul Sharma", text: "Got my loan approved very fast. Great service!" },
            { name: "Neha Verma", text: "Best GST & ITR support. Highly recommended." },
            { name: "Amit Singh", text: "Helped me choose the right health insurance." },
          ].map((t, i) => (
            <div key={i} className="bg-white border rounded-2xl p-5 shadow-sm">
              <p className="text-sm text-slate-600">“{t.text}”</p>
              <p className="text-xs mt-3 font-semibold text-red-600">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ⭐ FOOTER */}
      <footer className="bg-white border-t mt-10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 text-sm text-slate-500">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div>
              <p className="font-semibold text-slate-700">
                One Point Financial & Tax Services
              </p>
              <p>Financial • Tax • Investment • Digital Services</p>
            </div>

            <div className="flex gap-4">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Disclaimer</a>
            </div>
          </div>

          <p className="text-xs mt-4">
            *We are service providers and not a bank/NBFC. Loan approval depends on partner policies.
          </p>
        </div>
      </footer>

      {/* ⭐ FLOATING WHATSAPP */}
      <div className="fixed bottom-6 right-6 z-50">

      <button
        onClick={() => setShowLeadPopup(true)}
        className={`flex items-center gap-2 bg-green-500 text-white px-4 py-3 rounded-full shadow-xl hover:scale-105 transition ${
          startFloating ? "animate-bounce" : ""
        }`}
      >
        <MessageCircle size={18} />
        <span className="text-sm font-medium">Free Consultation</span>
      </button>

      </div>

      {/* ⭐ APPLY DIALOG */}
      <AnimatePresence>
        {showDialog && (
          <motion.div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <motion.div className="bg-white rounded-2xl p-6 w-80 relative shadow-xl">
              <button onClick={() => setShowDialog(false)} className="absolute right-3 top-3">
                <X size={18} />
              </button>

              <h3 className="font-semibold mb-3">Apply for {selectedService}</h3>

              <input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full border p-2 rounded mb-2" />
              <input
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => {

                  const value = e.target.value.replace(/\D/g, "");

                  setPhone(value);

                  if(value.length === 10){
                    captureLead(value);
                  }

                }}
                className="w-full border p-2 rounded mb-4"
              />
              <button onClick={submitToWhatsApp} className="w-full bg-red-600 text-white py-2 rounded-xl flex items-center justify-center gap-2">
                <MessageCircle size={16} /> Send via WhatsApp
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {showLeadPopup && (

              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

              <div className="bg-white rounded-2xl p-6 w-80 relative shadow-xl">

              <button
              onClick={()=>{
                setShowLeadPopup(false);
                setStartFloating(true);
              }}
              className="absolute right-3 top-3 text-gray-400"
              >
              ✕
              </button>

              <h3 className="text-lg font-semibold mb-2">
              Free Financial Consultation
              </h3>

              <p className="text-xs text-gray-500 mb-4">
              Get expert advice on loans, tax, insurance & investments.
              </p>

              <input
              placeholder="Your Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              className="w-full border p-2 rounded mb-2"
              />

              <input
              placeholder="Phone Number"
              value={phone}
              onChange={(e)=>setPhone(e.target.value)}
              className="w-full border p-2 rounded mb-4"
              />

              <button
              onClick={submitToWhatsApp}
              className="w-full bg-red-600 text-white py-2 rounded-xl flex items-center justify-center gap-2"
              >
              <MessageCircle size={16}/>
              Get Free Consultation
              </button>

              </div>
              </div>

              )}
    </div>
  );
}



