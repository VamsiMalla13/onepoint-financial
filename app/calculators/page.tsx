"use client";

import { useRouter } from "next/navigation";

export default function CalculatorsPage() {

const router = useRouter();

const calculators = [
  {name:"EMI Calculator",slug:"emi"},
  {name:"SIP Calculator",slug:"sip"},
  {name:"Income Tax Calculator",slug:"income-tax"},
  {name:"GST Calculator",slug:"gst"},
  {name:"Retirement Calculator",slug:"retirement"},
  {name:"Loan Eligibility Calculator",slug:"loan-eligibility"},
];

return (

<div className="max-w-6xl mx-auto p-6">

<h1 className="text-2xl font-bold mb-6">
Financial Calculators
</h1>

<div className="grid md:grid-cols-3 gap-6">

{calculators.map((c,i)=>(
<div
key={i}
onClick={()=>router.push(`/calculators/${c.slug}`)}
className="p-6 border rounded-xl shadow hover:shadow-lg cursor-pointer"
>

<h3 className="font-semibold">
{c.name}
</h3>

</div>
))}

</div>

</div>

);

}