"use client";

import { useState } from "react";

export default function EmiCalculator(){

const [amount,setAmount] = useState(500000);
const [rate,setRate] = useState(10);
const [years,setYears] = useState(5);

const calculateEMI = ()=>{

const P = amount;
const r = rate / 12 / 100;
const n = years * 12;

const emi =
(P * r * Math.pow(1+r,n)) /
(Math.pow(1+r,n)-1);

return Math.round(emi);

}

return(

<div className="max-w-3xl mx-auto p-6">

<h1 className="text-xl font-bold mb-6">
Loan EMI Calculator
</h1>

<div className="grid gap-4">

<input
type="number"
value={amount}
onChange={(e)=>setAmount(Number(e.target.value))}
className="border p-2 rounded"
placeholder="Loan Amount"
/>

<input
type="number"
value={rate}
onChange={(e)=>setRate(Number(e.target.value))}
className="border p-2 rounded"
placeholder="Interest Rate"
/>

<input
type="number"
value={years}
onChange={(e)=>setYears(Number(e.target.value))}
className="border p-2 rounded"
placeholder="Tenure (Years)"
/>

</div>

<div className="mt-6 text-lg font-semibold text-red-600">
Monthly EMI: ₹ {calculateEMI()}
</div>

</div>

)

}