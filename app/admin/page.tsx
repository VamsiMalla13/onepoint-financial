"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {

  const [leads,setLeads] = useState([]);

  useEffect(()=>{

    const stored = JSON.parse(
      localStorage.getItem("leads") || "[]"
    );

    setLeads(stored);

  },[]);

  return (

    <div className="p-10">

      <h1 className="text-2xl font-bold mb-6">
        Lead Dashboard
      </h1>

      <table className="w-full border">

        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">Service</th>
            <th className="p-2 border">Time</th>
          </tr>
        </thead>

        <tbody>

          {leads.map((lead:any,i)=>(
            <tr key={i}>

              <td className="border p-2">{lead.name}</td>
              <td className="border p-2">{lead.phone}</td>
              <td className="border p-2">{lead.service}</td>
              <td className="border p-2">{lead.time}</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>

  );

}