import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
} from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { IoLocationSharp } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-green-800 to-emerald-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {/* About Section */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 border-b-2 border-green-400 pb-2 inline-block">
              About Us
            </h3>
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-gray-200">
              Rahamania Mission is dedicated to providing quality education and
              nurturing young minds to become responsible global citizens. We
              believe in holistic development through academic excellence and
              character building.
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 pt-2">
              <a
                href="#"
                className="bg-green-700 hover:bg-green-600 p-2 sm:p-2.5 md:p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-xs sm:text-sm md:text-base" />
              </a>
              <a
                href="#"
                className="bg-green-700 hover:bg-green-600 p-2 sm:p-2.5 md:p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                aria-label="Twitter"
              >
                <FaTwitter className="text-xs sm:text-sm md:text-base" />
              </a>
              <a
                href="#"
                className="bg-green-700 hover:bg-green-600 p-2 sm:p-2.5 md:p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                aria-label="Instagram"
              >
                <FaInstagram className="text-xs sm:text-sm md:text-base" />
              </a>
              <a
                href="#"
                className="bg-green-700 hover:bg-green-600 p-2 sm:p-2.5 md:p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-xs sm:text-sm md:text-base" />
              </a>
              <a
                href="#"
                className="bg-green-700 hover:bg-green-600 p-2 sm:p-2.5 md:p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                aria-label="YouTube"
              >
                <FaYoutube className="text-xs sm:text-sm md:text-base" />
              </a>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 border-b-2 border-green-400 pb-2 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 md:space-y-3">
              <li>
                <a
                  href="#admission-process"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></span>
                  Admission Process
                </a>
              </li>
              <li>
                <a
                  href="#fee-structure"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></span>
                  Fee Structure
                </a>
              </li>
              <li>
                <a
                  href="#scholarship"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></span>
                  Scholarship
                </a>
              </li>
              <li>
                <a
                  href="#notices"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></span>
                  Notices
                </a>
              </li>
            </ul>
          </div>

          {/* Important Links Section */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 border-b-2 border-green-400 pb-2 inline-block">
              Important Links
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 md:space-y-3">
              <li>
                <a
                  href="#about"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></span>
                  About School
                </a>
              </li>
              <li>
                <a
                  href="#academics"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></span>
                  Academics
                </a>
              </li>
              <li>
                <a
                  href="#facilities"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></span>
                  Facilities
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></span>
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></span>
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info Section */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 border-b-2 border-green-400 pb-2 inline-block">
              Contact Info
            </h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <IoLocationSharp className="text-green-400 mt-0.5 sm:mt-1 flex-shrink-0 text-sm sm:text-base md:text-lg" />
                <p className="text-xs sm:text-sm md:text-base text-gray-200 leading-relaxed">
                  Village Amtala, PO Amtala<br />
                  PS-Nowda, Dist-Murshidabad<br />
                  PIN 742121, West Bengal, India
                </p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <FaPhoneAlt className="text-green-400 mt-0.5 sm:mt-1 flex-shrink-0 text-xs sm:text-sm md:text-base" />
                <div className="text-xs sm:text-sm md:text-base text-gray-200 space-y-1">
                  <p className="hover:text-green-300 transition-colors">
                    <a href="tel:+919614498494">+91 96144 98494</a>
                  </p>
                  <p className="hover:text-green-300 transition-colors">
                    <a href="tel:+919733563658">+91 97335 63658</a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <IoMdMail className="text-green-400 mt-0.5 sm:mt-1 flex-shrink-0 text-sm sm:text-base md:text-lg" />
                <a
                  href="mailto:rmamtala@gmail.com"
                  className="text-xs sm:text-sm md:text-base text-gray-200 hover:text-green-300 transition-colors duration-300 break-all"
                >
                  rmamtala@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 pt-6 sm:pt-7 md:pt-8 border-t border-green-700">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 md:gap-6">
            <p className="text-xs sm:text-sm md:text-base text-gray-300 text-center sm:text-left">
              © {new Date().getFullYear()} Rahamania Mission. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-end gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm md:text-base">
              <a
                href="#privacy"
                className="text-gray-300 hover:text-green-300 transition-colors duration-300 whitespace-nowrap"
              >
                Privacy Policy
              </a>
              <span className="hidden sm:inline text-gray-600">|</span>
              <a
                href="#terms"
                className="text-gray-300 hover:text-green-300 transition-colors duration-300 whitespace-nowrap"
              >
                Terms & Conditions
              </a>
              <span className="hidden sm:inline text-gray-600">|</span>
              <a
                href="#sitemap"
                className="text-gray-300 hover:text-green-300 transition-colors duration-300 whitespace-nowrap"
              >
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;