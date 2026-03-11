"use client";

import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CategoryBar({ services }: any) {

  const router = useRouter();

  const goToService = (name: string) => {

    const slug = name
      .toLowerCase()
      .replace(/&/g,"")
      .replace(/\s+/g,"-");

    router.push(`/service/${slug}`);
  };

  return (
    <div className="sticky top-[56px] z-40 bg-white border-b hidden lg:block">

      <div className="max-w-7xl mx-auto px-6 flex gap-10 py-3 text-sm font-semibold">

        {services.map((service:any,idx:number)=>(
          <div key={idx} className="relative group">

            <button className="flex items-center gap-1">
              {service.category} <ChevronDown size={14}/>
            </button>

            <div className="absolute hidden group-hover:block top-full left-0 bg-white shadow-xl rounded-xl p-3 w-56 border">

              {service.subServices.map((sub:string,i:number)=>(
                <p
                  key={i}
                  onClick={()=>goToService(sub)}
                  className="text-xs py-1 cursor-pointer hover:text-red-600"
                >
                  {sub}
                </p>
              ))}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}