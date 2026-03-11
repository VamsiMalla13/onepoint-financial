"use client";

import { useState } from "react";

export default function TaxCalculator(){

const [income,setIncome] = useState(500000);

const calculateTax = ()=>{

if(income <= 250000) return 0;
if(income <= 500000) return income * 0.05;
if(income <= 1000000) return income * 0.2;

return income * 0.3;

}

return(

<div className="max-w-3xl mx-auto p-6">

<h1 className="text-xl font-bold mb-6">
Income Tax Calculator
</h1>

<input
type="number"
value={income}
onChange={(e)=>setIncome(Number(e.target.value))}
className="border p-2 rounded w-full"
/>

<div className="mt-6 text-lg font-semibold text-red-600">
Estimated Tax: ₹ {calculateTax()}
</div>

</div>

)

}