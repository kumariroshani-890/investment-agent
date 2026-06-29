"use client";

import { useEffect, useState } from "react";

export default function StockCard({ company }) {
  const [stock, setStock] = useState(null);

  useEffect(() => {
  if (!company) return;

  fetch(`/api/stock?company=${company}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        setStock(data);
      }
    });
}, [company]);
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <h2 className="text-xl font-bold text-white mb-5">
        📊 Stock Information
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

        <div>
          <p className="text-gray-500 text-sm">Company</p>
          <p className="text-white font-semibold">{company}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Current Price</p>
          <p className="text-green-400 font-semibold">
  {stock ? `$${stock.price}` : "Loading..."}
</p>
          
        </div>

        <div>
          <p className="text-gray-500 text-sm">Day Change</p>
    
          <p className="text-green-400 font-semibold">
  {stock ? `$${stock.price}` : "Loading..."}
</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Market Cap</p>
          
          <p className="text-white">
  {stock ? stock.marketCap : "Loading..."}
</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Sector</p>

          <p className="text-white">
  {stock ? stock.sector : "Loading..."}
</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Exchange</p>
          
          <p className="text-white">
  {stock ? stock.exchange : "Loading..."}
</p>
        </div>

      </div>
    </div>
  );
}