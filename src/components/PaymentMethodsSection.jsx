//__PaymentMethodsSection__//
import React from "react";

const PaymentMethodsSection = () => {
  const paymentMethods = [
    { id: 1, name: "VISA" },
    { id: 2, name: "MasterCard" },
    { id: 3, name: "PayPal" },
    { id: 4, name: "AMERICAN EXPRESS" },
    { id: 5, name: "VISA Electron" },
    { id: 6, name: "MasterCard" },
    { id: 7, name: "PayPal" },
    { id: 8, name: "USDT" },
  ];

  return (
    <section className="py-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 relative ">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-5">
          <h2 className="text-3xl font-bold text-white mb-3">
            طرق الدفع المدعومة
          </h2>
        </div>

        <div className="relative group">
          {/* effects*/}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-gray-800 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-gray-800 to-transparent z-10"></div>

          <marquee className="mb-10 flex flex-wrap gap-4 border-t-2 border-b-2 py-2 border-blue-400">
            <div className="flex  ">
              {paymentMethods.map((method, index) => (
                <div
                  key={`second-${method.id}-${index}`}
                  className="flex-shrink-0"
                >
                  <div className="bg-white/5 mx-6 backdrop-blur-md rounded-xl px-8 py-4 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:bg-white/10 hover:scale-105 min-w-[180px] text-center shadow-lg">
                    <span className=" font-bold text-xl tracking-wider bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      {method.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </marquee>
        </div>
      </div>
    </section>
  );
};

export default PaymentMethodsSection;
