"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { servicesConfig } from "@/config/servicesConfig";
import Header from "@/components/Header";
import CategoryBar from "@/components/CategoryBar";

const services = [
  { category: "Insurance", subServices: ["Health Insurance","Life Insurance","Term Insurance","Vehicle Insurance"] },
  { category: "Loans", subServices: ["Personal Loan","Home Loan","Business Loan","Education Loan","Car Loan","Gold Loan"] },
  { category: "GST & Accounting", subServices: ["ITR Filing","GST Registration","GST Returns","Accounting & Audit","Tax Notice Support"] },
  { category: "Credit Cards", subServices: ["Cashback Cards","Travel Cards","Business Cards","Lifetime Free Cards"] },
  { category: "Company Registration", subServices: ["Private Limited Company","LLP Registration","OPC Registration","Partnership Registration","NGO Registration","Trademark Registration"] },
  { category: "Investments", subServices: ["SIP","Mutual Funds","ELSS","Retirement Planning","Real Estate Investment"] },
  { category: "Digital Marketing", subServices: ["Website Development","SEO","Google Ads","Meta Ads","Social Media Marketing","Data Analysis","AI Implementation"] },
];

export default function ServicePage() {

  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const service = servicesConfig[slug];

  const [name,setName] = useState("");
  const [phone,setPhone] = useState("");
  const [showSuccess,setShowSuccess] = useState(false);

  if(!service){
    return <div className="p-10">Service Not Found</div>;
  }

  const captureLead = async (phone:string) => {

    if(phone.length !== 10) return;

    const lead = {
      name,
      phone,
      service: service.title,
      source: "website",
      time: new Date().toISOString()
    };

    try{

      await fetch(
        "https://script.google.com/macros/s/AKfycbwnVRrnau92Te6a-wDCcqe0si8NRdPfyUHXC2FCFSbITsLOAbGS6udBzMaSCwK5M8ht/exec",
        {
          method:"POST",
          body: JSON.stringify(lead)
        }
      );

    }catch(err){
      console.log("Lead capture failed",err);
    }

  };

  const submitToWhatsApp = () => {

    if(!name || phone.length !== 10){
      alert("Please enter valid details");
      return;
    }
  
    captureLead(phone);
  
    // ⭐ SHOW SUCCESS POPUP
    setShowSuccess(true);
  
    const message =
      `Hello, I want ${service.title}. Name: ${name}, Phone: ${phone}`;
  
    // ⭐ OPEN WHATSAPP AFTER POPUP
    setTimeout(() => {
      window.open(
        `https://wa.me/917893450503?text=${encodeURIComponent(message)}`,
        "_blank"
      );
    }, 10000);
  
    // ⭐ REDIRECT HOME
    setTimeout(() => {
      router.push("/");
    }, 10500);
  
  };

  return (

    <div className="min-h-screen flex flex-col bg-[#f8fafc]">

      <Header toggleMenu={() => {}} />
      <CategoryBar services={services} setActiveIcon={() => {}} />

      {/* BREADCRUMB */}

      <div className="max-w-6xl mx-auto px-4 md:px-6 mt-4 text-sm text-gray-500 flex items-center gap-2">

        <span
          onClick={()=>router.push("/")}
          className="cursor-pointer hover:text-red-600"
        >
          Home
        </span>

        <span>›</span>

        <span className="text-gray-400">
          {service.category}
        </span>

        <span>›</span>

        <span className="font-semibold text-gray-700">
          {service.title}
        </span>

      </div>

      {/* HERO SECTION */}

      <div className="relative w-full h-[360px] flex items-center mt-4">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${service.hero})` }}
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 text-white">

          <h1 className="text-3xl md:text-4xl font-bold">
            {service.title}
          </h1>

          <p className="text-sm opacity-90 mt-2">
            Secure your future with expert financial guidance.
          </p>

          <div className="flex flex-wrap gap-3 mt-4">
            {service.benefits.map((b:string,i:number)=>(
              <div
                key={i}
                className="bg-white/20 backdrop-blur-md text-xs px-3 py-1 rounded-full"
              >
                ⭐ {b}
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* APPLICATION CARD */}

      <div className="max-w-4xl w-full mx-auto bg-white rounded-3xl shadow-2xl p-6 md:p-10 border -mt-20 relative z-10">

        <div className="flex items-center justify-between mb-6">

          <div className="text-xs font-semibold text-red-600">
            Step 1: Fill Details
          </div>

          <div className="h-1 bg-red-100 flex-1 mx-3 rounded-full">
            <div className="h-1 bg-red-600 w-1/2 rounded-full"/>
          </div>

          <div className="text-xs text-slate-400">
            Step 2: Advisor Call
          </div>

        </div>

        <h3 className="font-semibold mb-3 text-slate-800">
          Documents Required
        </h3>

        <div className="grid sm:grid-cols-2 gap-3 mb-6">

          {service.docs.map((d:string,i:number)=>(
            <div
              key={i}
              className="bg-red-50 text-red-700 text-sm px-3 py-2 rounded-lg"
            >
              ✅ {d}
            </div>
          ))}

        </div>

        <h3 className="font-semibold mb-2 text-slate-800">
          Apply Now
        </h3>

        <input
          placeholder="Your Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          className="w-full border p-3 rounded-xl mb-3 focus:ring-2 focus:ring-red-500"
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e)=>{

            const value = e.target.value.replace(/\D/g,"");
            setPhone(value);

            if(value.length === 10){
              captureLead(value);
            }

          }}
          className="w-full border p-3 rounded-xl mb-5 focus:ring-2 focus:ring-red-500"
        />

        <button
          onClick={submitToWhatsApp}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl font-semibold transition flex items-center justify-center gap-2 shadow-lg"
        >
          <MessageCircle size={18}/>
          Submit & Continue
        </button>

      </div>

      {/* MOBILE APPLY BUTTON */}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-3 flex justify-between items-center md:hidden">

        <p className="text-xs font-medium">
          {service.title}
        </p>

        <button
          onClick={submitToWhatsApp}
          className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm"
        >
          Apply Now
        </button>

      </div>
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-80 text-center shadow-xl">

            <div className="text-green-600 text-4xl mb-3">✓</div>

            <h3 className="text-lg font-semibold mb-2">
              Thank You!
            </h3>

            <p className="text-sm text-gray-600">
              Your details have been submitted successfully.
            </p>

            <p className="text-xs text-gray-500 mt-2">
              Opening WhatsApp... 
            </p>

          </div>
        </div>
      )}

    </div>

  );
}