"use client";

import { useState } from "react";

export default function SipCalculator(){

const [investment,setInvestment] = useState(5000);
const [rate,setRate] = useState(12);
const [years,setYears] = useState(10);

const months = years * 12;

const futureValue =
investment *
((Math.pow(1+rate/100/12,months)-1)/(rate/100/12)) *
(1+rate/100/12);

return(

<div className="max-w-3xl mx-auto p-6">

<h1 className="text-xl font-bold mb-6">
SIP Calculator
</h1>

<div className="grid gap-4">

<input
type="number"
value={investment}
onChange={(e)=>setInvestment(Number(e.target.value))}
className="border p-2 rounded"
placeholder="Monthly Investment"
/>

<input
type="number"
value={rate}
onChange={(e)=>setRate(Number(e.target.value))}
className="border p-2 rounded"
placeholder="Expected Return %"
/>

<input
type="number"
value={years}
onChange={(e)=>setYears(Number(e.target.value))}
className="border p-2 rounded"
placeholder="Years"
/>

</div>

<div className="mt-6 text-lg font-semibold text-red-600">
Future Value: ₹ {Math.round(futureValue)}
</div>

</div>

)

}