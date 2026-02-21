"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

// ✅ PROFESSIONAL COMPONENT STRUCTURE
// Fixed JSX syntax + swipe tabs

/* ================= HEADER ================= */
function Header({ scrolled }: { scrolled: boolean }) {
  return (
    <header
      className={`w-full sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md border-slate-200 py-2"
          : "bg-white/80 border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-700 text-white flex items-center justify-center font-bold">
            OP
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">OnePoint Financial</h1>
            <p className="text-xs text-slate-500">Tax • Loans • Insurance</p>
          </div>
        </div>

        <a
          href="https://wa.me/917893450503"
          target="_blank"
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl items-center gap-2 hidden sm:flex"
        >
          <MessageCircle size={16} /> WhatsApp
        </a>
      </div>
    </header>
  );
}

/* ================= SERVICE CARD ================= */
function ServiceCard({ service, openApplicationPage }: any) {
  return (
    <motion.div whileHover={{ y: -4 }}>
      <Card
        onClick={() => openApplicationPage(service.title)}
        className="cursor-pointer overflow-hidden rounded-3xl border border-slate-200 hover:shadow-xl transition-all"
      >
        <div className="relative flex flex-col md:flex-row items-stretch group">
          <div className="md:w-1/3 h-56 md:h-auto overflow-hidden rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none relative flex">
            <img
              src={service.image}
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
          </div>

          <CardContent className="md:w-2/3 p-8">
            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
            <div className="flex flex-wrap gap-2">
              {service.subServices.map((sub: string, i: number) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    openApplicationPage(service.title, sub);
                  }}
                  className="bg-blue-50 hover:bg-blue-100 transition px-3 py-1 rounded-full text-sm"
                >
                  {sub}
                </button>
              ))}
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  );
}

/* ================= APPLY PAGE ================= */
function ApplyPage({
  services,
  selectedService,
  selectedSubService,
  setSelectedSubService,
  step,
  setStep,
  name,
  setName,
  phone,
  setPhone,
  setView,
}: any) {
  const currentService = services.find((s: any) => s.title === selectedService);

  return (
    <motion.section
      key="apply"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.4 }}
      className="relative max-w-3xl mx-auto px-6 py-16 overflow-hidden rounded-3xl"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        {services
          .filter((s: any) => s.title === selectedService)
          .map((s: any, i: number) => (
            <img
              key={i}
              src={s.image}
              className="w-full h-full object-cover opacity-10 blur-sm"
            />
          ))}
      </div>

      <div className="relative z-10">
        <button onClick={() => setView("home")} className="mb-6 text-blue-600">
          ← Back
        </button>

        <h2 className="text-3xl font-bold mb-6">
          Apply for {selectedSubService || selectedService}
        </h2>

        {/* ⭐ Service selector logic */}
        {step === 1 && (
          <div className="flex flex-col gap-4 max-w-md">
            <select
              value={selectedSubService}
              onChange={(e) => setSelectedSubService(e.target.value)}
              className="border p-3 rounded-xl"
            >
              {/* If main service clicked → show ALL subservices */}
              {!selectedSubService && <option value="">Select Service</option>}

              {/* If user clicked main service */}
              {!selectedSubService &&
                currentService?.subServices.map((sub: string, i: number) => (
                  <option key={i} value={sub}>{sub}</option>
                ))}

              {/* If user clicked subservice directly → show only that service */}
              {selectedSubService && (
                <option value={selectedSubService}>{selectedSubService}</option>
              )}
            </select>

            <Button disabled={!selectedSubService} onClick={() => setStep(2)}>
              Continue
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4 bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="border p-3 rounded-xl"
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Mobile Number"
              className="border p-3 rounded-xl"
            />
            <Button
              onClick={() => {
                const message = `Hi, I want ${selectedSubService || selectedService}
Name: ${name}
Phone: ${phone}`;
                const url = `https://wa.me/917893450503?text=${encodeURIComponent(
                  message
                )}`;
                window.open(url, "_blank");
              }}
            >
              Submit on WhatsApp
            </Button>
          </div>
        )}
      </div>
    </motion.section>
  );
}

/* ================= MAIN APP ================= */
export default function OnePointFinancialProApp() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [view, setView] = useState("home");

  const [selectedService, setSelectedService] = useState("");
  const [selectedSubService, setSelectedSubService] = useState("");
  const [step, setStep] = useState(1);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      category: "Insurance",
      title: "Insurance Services",
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
      subServices: ["Health Insurance", "Life Insurance", "Term Insurance", "Vehicle Insurance"],
    },
    {
      category: "Loans",
      title: "Loan Services",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
      subServices: ["Personal Loan", "Home Loan", "Business Loan", "Education Loan", "Car Loan"],
    },
    {
      category: "GST & Accounting",
      title: "GST & Tax Services",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
      subServices: ["ITR Filing", "GST Registration", "GST Returns", "Accounting & Audit", "Tax Notice Support"],
    },
    {
      category: "Credit Cards",
      title: "Credit Card Services",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop",
      subServices: ["Cashback Cards", "Travel Cards", "Business Cards", "Lifetime Free Cards"],
    },
    {
      category: "Company Registration",
      title: "Company & NGO Registration",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
      subServices: ["Private Limited Company", "LLP Registration", "OPC Registration", "NGO Registration", "Trademark Registration"],
    },
    {
      category: "Investments",
      title: "Investment & Mutual Funds",
      image:
        "https://images.unsplash.com/photo-1460472178825-e5240623afd5?q=80&w=1200&auto=format&fit=crop",
      subServices: ["SIP", "Mutual Funds", "ELSS", "Retirement Planning", "Real Estate Investment"],
    },
    {
      category: "Digital Marketing",
      title: "Website & Digital Marketing",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      subServices: ["Website Development", "SEO", "Google Ads", "Meta Ads", "Social Media Marketing"],
    },
  ];

  const tabs = [
    "All",
    "Insurance",
    "Loans",
    "GST & Accounting",
    "Credit Cards",
    "Company Registration",
    "Investments",
    "Digital Marketing",
  ];

  const filteredServices =
    activeTab === "All" ? services : services.filter((s) => s.category === activeTab);

  const openApplicationPage = (serviceTitle: string, subName = "") => {
    setSelectedService(serviceTitle);
    setSelectedSubService(subName);
    setStep(1);
    setView("apply");
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <Header scrolled={scrolled} />

      <motion.div layout>
        {view === "home" && (
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            <section className="bg-blue-700 text-white">
              <div className="text-center px-6 py-20 max-w-5xl mx-auto">
                <h1 className="text-5xl font-bold">OnePoint Financial & Tax Services</h1>
              </div>
            </section>

            {/* ⭐ FINTECH SWIPE TABS — GROW STYLE */}
            <section className="px-6 pt-12 max-w-6xl mx-auto">
              <div className="relative">
                <div className="flex gap-3 overflow-x-auto whitespace-nowrap pb-3">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`relative flex-shrink-0 px-5 py-2 rounded-full border transition-all duration-300 ${
                        activeTab === tab
                          ? "text-white border-blue-600"
                          : "bg-white hover:border-blue-500"
                      }`}
                    >
                      {activeTab === tab && (
                        <motion.span
                          layoutId="activeTab"
                          className="absolute inset-0 bg-blue-600 rounded-full -z-10"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="px-6 py-10 max-w-6xl mx-auto flex flex-col gap-6">
              {filteredServices.map((service, index) => (
                <ServiceCard
                  key={index}
                  service={service}
                  openApplicationPage={openApplicationPage}
                />
              ))}
            </section>
          </motion.div>
        )}

        {view === "apply" && (
          <ApplyPage
            services={services}
            selectedService={selectedService}
            selectedSubService={selectedSubService}
            setSelectedSubService={setSelectedSubService}
            step={step}
            setStep={setStep}
            name={name}
            setName={setName}
            phone={phone}
            setPhone={setPhone}
            setView={setView}
          />
        )}
      </motion.div>

      <footer className="text-center py-10 text-sm text-slate-500">
        © {new Date().getFullYear()} OnePoint Financial & Tax Services
      </footer>
    </div>
  );
}
