//__Header__//
import React, { useState } from "react";
import {
  FaWhatsapp,
  FaBars,
  FaTimes,
  FaGlobe,
  FaChevronDown,
} from "react-icons/fa";

const Header = ({ onCountrySelect }) => {
  const [selectedCountry, setSelectedCountry] = useState("EG");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);

  const countries = [
    { code: "EG", name: "مصر", currency: "ج.م", flag: "🇪🇬" },
    { code: "SA", name: "السعودية", currency: "ر.س", flag: "🇸🇦" },
    { code: "AE", name: "الإمارات", currency: "د.إ", flag: "🇦🇪" },
    { code: "US", name: "أمريكا", currency: "$", flag: "🇺🇸" },
    { code: "EU", name: "أوروبا", currency: "€", flag: "🇪🇺" },
  ];

  const selectedCountryData = countries.find(
    (country) => country.code === selectedCountry
  );

  const handleCountrySelect = (country) => {
    setSelectedCountry(country.code);
    onCountrySelect(country);
    // setIsCountryDropdownOpen(false);
    // setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-black border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="w-32 h-10 bg-gray-700 rounded flex items-center justify-center">
            <img src="/logo.jpg" alt="CemeUtv logo" />
          </div>

          {/* nav For Laptop */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block relative">
              <button
                onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                className="flex items-center space-x-3 bg-gray-900 hover:bg-gray-700 border border-fuchsia-400 rounded-lg px-4 py-2 text-white transition-all duration-300 min-w-48 justify-between"
              >
                <div className="flex items-center space-x-2">
                  <FaGlobe className="text-fuchsia-400" />
                  <span className="text-lg">{selectedCountryData.flag}</span>
                  <span className="text-sm">{selectedCountryData.name}</span>
                </div>
                <FaChevronDown
                  className={`text-gray-400 transition-transform duration-300 ${
                    isCountryDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown for labtop*/}
              {isCountryDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-full bg-gray-800 border border-gray-600 rounded-lg shadow-xl z-50 animate-fadeIn">
                  {countries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => handleCountrySelect(country)}
                      className={`flex items-center space-x-3 w-full px-4 py-3 text-left transition-all duration-200 ${
                        selectedCountry === country.code
                          ? "bg-blue-600 text-white"
                          : "text-gray-300 hover:bg-gray-700"
                      } ${
                        country.code !== countries[0].code
                          ? "border-t border-gray-600"
                          : ""
                      }`}
                    >
                      <span className="text-lg">{country.flag}</span>
                      <span className="flex-1 text-sm">{country.name}</span>
                      <span className="text-xs text-gray-400">
                        {country.currency}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a
              href="https://wa.me/message/T5TPLJI4W7NCK1"
              rel="noopener noreferrer"
              className="hidden md:block border-3 border-white outline-3 outline-green-500 bg-green-500 hover:bg-green-600 text-white p-2 rounded-full transition-all duration-300"
            >
              <FaWhatsapp className="text-2xl font-bold" />
            </a>
          </div>

          {/* nav For mobile */}
          <div className="flex items-center space-x-4 md:hidden">
            <div className="flex items-center space-x-2 bg-gray-900 px-3 py-2 rounded-lg border border-gray-600">
              <span className="text-lg text-fuchsia-400">
                {selectedCountryData.flag}
              </span>
              <span className="text-sm text-white">
                {selectedCountryData.name}
              </span>
            </div>

            {/* menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="cursor-pointer text-white p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-all duration-300 border border-fuchsia-400"
            >
              {isMobileMenuOpen ? (
                <FaTimes className="text-xl" />
              ) : (
                <FaBars className="text-xl" />
              )}
            </button>

            <a
              href="https://wa.me/message/T5TPLJI4W7NCK1"
              rel="noopener noreferrer"
              className="border-3 border-white outline-3 outline-green-500 bg-green-500 hover:bg-green-600 text-white p-2 rounded-full transition-all duration-300"
            >
              <FaWhatsapp className="text-2xl" />
            </a>
          </div>
        </div>

        {/* drop_down for mobile*/}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 bg-gray-800 rounded-lg p-4 border border-gray-700 animate-slideDown">
            <div className="space-y-2">
              {countries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => handleCountrySelect(country)}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-lg transition-all duration-300 ${
                    selectedCountry === country.code
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{country.flag}</span>
                    <span className="text-sm">{country.name}</span>
                  </div>
                  <span className="text-xs text-gray-300">
                    {country.currency}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
