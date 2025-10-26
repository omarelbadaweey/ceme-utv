//__PackagesSection__//
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import data from "../data.json";

const PackagesSection = ({ selectedCountry }) => {
  const navigate = useNavigate();

  const packages = data;
  const getPrice = (pkg) => {
    const price = pkg.price[selectedCountry?.code] || pkg.price.US;
    const currency = selectedCountry?.currency || "$";
    return { price, currency };
  };

  const getOriginalPrice = (pkg) => {
    const price =
      pkg.originalPrice[selectedCountry?.code] || pkg.originalPrice.US;
    const currency = selectedCountry?.currency || "$";
    return { price, currency };
  };

  const handlePackageClick = (pkg) => {
    navigate(`/package/${pkg.id}`);
  };

  return (
    <section dir="rtl" id="packages" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 ">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            باقات{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Ceme UTV
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            اختر الباقة التي تناسب احتياجاتك واستمتع بأفضل تجربة بث
          </p>
        </div>

        {/*cards*/}
        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg) => {
            const { price, currency } = getPrice(pkg);
            const { price: originalPrice } = getOriginalPrice(pkg);

            return (
              <div
                key={pkg.id}
                className={`animation relative bg-gray-800 rounded-2xl border-2 transition-all duration-500 transform hover:scale-[1.04] hover:shadow-2xl cursor-pointer ${
                  pkg.popular
                    ? "border-cyan-500 shadow-cyan-500/20"
                    : "border-gray-700 hover:border-cyan-400"
                }`}
                onClick={() => handlePackageClick(pkg)}
              >
                {/* علامة الأكثر شيوعاً */}
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      ⭐ الأكثر شيوعاً
                    </div>
                  </div>
                )}

                <div className="p-6">
                  <div className="text-center mb-4">
                    <div
                      className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${pkg.color} text-white text-2xl mb-4`}
                    >
                      <pkg.icon />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {pkg.name}
                    </h3>
                    <div className="flex items-center justify-center space-x-2 text-gray-300">
                      <span>لمدة</span>
                      <span className="text-cyan-400 font-semibold">
                        {pkg.duration}
                      </span>
                    </div>
                  </div>

                  {/*__price__*/}
                  <div className="text-center mb-5">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className="text-3xl font-bold text-white">
                        {price} {currency}
                      </span>
                      <span className="text-lg text-gray-400 line-through">
                        {originalPrice} {currency}
                      </span>
                    </div>
                    <div className="text-green-400 text-sm font-semibold">
                      وفر {originalPrice - price} {currency}
                    </div>
                  </div>

                  {/*features*/}
                  <div className="space-y-3 mb-6">
                    {pkg.features.slice(0, 4).map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center space-x-3 text-sm"
                      >
                        <FaCheck className="text-green-500 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                    {pkg.features.length > 4 && (
                      <div className="text-cyan-400 text-sm text-center">
                        +{pkg.features.length - 4} ميزة أخرى
                      </div>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePackageClick(pkg);
                    }}
                    className={`cursor-pointer w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                      pkg.popular
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg"
                        : "bg-gray-700 hover:bg-gray-600 text-white border border-gray-600"
                    }`}
                  >
                    اختيار الباقة
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
