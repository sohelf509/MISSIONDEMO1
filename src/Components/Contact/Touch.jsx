import React, { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const Touch = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    dateOfBirth: "",
    gender: "",
    classApplying: "",
    parentsName: "",
    phoneNumber: "",
    whatsappNumber: "",
    email: "",
    schoolTourRequired: "No",
    scheduleTour: "",
    tourTimeSlot: "",
    sourceOfInfo: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    alert("Form submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Section - Contact Info */}
          <div className="bg-gradient-to-br from-green-600 to-emerald-700 text-white p-6 sm:p-8 md:p-10 lg:p-12">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
              Connect with us
            </h1>
            <p className="text-base sm:text-lg mb-6 sm:mb-8">We'd love to hear from you!</p>

            <div className="flex items-start gap-3 mb-6 sm:mb-8">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0" />
              <div className="text-sm sm:text-base">
                <p className="font-semibold">
                  Rahamania Mission
                </p>
                <p>Village Amtala, PO Amtala</p>
                <p>PS-Nowda, Dist-Murshidabad</p>
                <p>PIN 742121, West Bengal, India</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
              <div>
                <h3 className="font-semibold mb-3 text-sm sm:text-base">
                  Admission Inquiry Number & Email
                </h3>
                <div className="flex items-center gap-2 mb-2 text-sm sm:text-base">
                  <Phone className="w-4 h-4" />
                  <span>+91 96144 98494</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4" />
                  <span className="break-all">rmamtala@gmail.com</span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3 text-sm sm:text-base">
                  School Contact Numbers
                </h3>
                <div className="flex items-center gap-2 mb-2 text-sm sm:text-base">
                  <Phone className="w-4 h-4" />
                  <span>+91 96144 98494</span>
                </div>
                <div className="flex items-center gap-2 mb-2 text-sm sm:text-base">
                  <Phone className="w-4 h-4" />
                  <span>+91 97335 63658</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4" />
                  <span className="break-all">rmamtala@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Google Map Section */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <div className="p-3 sm:p-4">
                <h3 className="text-gray-800 font-bold mb-1 text-sm sm:text-base">
                  Rahamania Mission
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-2">
                  Village Amtala, PO Amtala, PS-Nowda, Dist-Murshidabad, PIN 742121, West Bengal, India
                </p>
                <a 
                  href="https://maps.app.goo.gl/wN3NyMrunLPqrQ9D8" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 text-xs sm:text-sm hover:underline font-medium"
                >
                  View larger map
                </a>
              </div>
              {/* Google Maps Embed */}
              <div className="h-48 sm:h-56 md:h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3300.2890441413347!2d88.43448727479739!3d23.92724558196513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f9695f7b0189c9%3A0xd1becb19315bfe5b!2sRAHAMANIA%20MISSION!5e1!3m2!1sen!2sin!4v1761196822075!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Rahamania Mission Location"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Section - Form */}
          <div className="p-6 sm:p-8 md:p-10 lg:p-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Get In Touch
            </h2>
            <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">
              Drop us your details for a quick response.
            </p>

            <div className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Student's Name*
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter student's name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Date of Birth*{" "}
                    <span className="text-gray-400 text-xs">
                      Eg. 14/01/2005
                    </span>
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Gender*
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Class Applying for*
                  </label>
                  <select
                    name="classApplying"
                    value={formData.classApplying}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select</option>
                    <option value="nursery">Nursery</option>
                    <option value="kg">KG</option>
                    <option value="1">Class 1</option>
                    <option value="2">Class 2</option>
                    <option value="3">Class 3</option>
                    <option value="4">Class 4</option>
                    <option value="5">Class 5</option>
                    <option value="6">Class 6</option>
                    <option value="7">Class 7</option>
                    <option value="8">Class 8</option>
                    <option value="9">Class 9</option>
                    <option value="10">Class 10</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Parents' Name*
                  </label>
                  <input
                    type="text"
                    name="parentsName"
                    value={formData.parentsName}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter parent's name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Phone Number*
                  </label>
                  <div className="flex gap-2">
                    <select className="px-2 sm:px-3 py-2 border border-gray-300 rounded-md bg-white text-xs sm:text-sm flex-shrink-0">
                      <option>🇮🇳 +91</option>
                    </select>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className="flex-1 px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent min-w-0"
                      placeholder="Enter phone number"
                    />
                  </div>
                </div>
              </div>

              {/* Fixed WhatsApp and Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="w-full">
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    WhatsApp Number*
                  </label>
                  <div className="flex gap-2">
                    <select className="px-2 sm:px-3 py-2 border border-gray-300 rounded-md bg-white text-xs sm:text-sm flex-shrink-0">
                      <option>🇮🇳 +91</option>
                    </select>
                    <input
                      type="tel"
                      name="whatsappNumber"
                      value={formData.whatsappNumber}
                      onChange={handleChange}
                      className="flex-1 px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent min-w-0"
                      placeholder="Enter WhatsApp number"
                    />
                  </div>
                </div>
                <div className="w-full">
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Email*
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    School Tour Required*
                  </label>
                  <select
                    name="schoolTourRequired"
                    value={formData.schoolTourRequired}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Schedule School Tour
                  </label>
                  <input
                    type="date"
                    name="scheduleTour"
                    value={formData.scheduleTour}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    School Tour Time Slot
                  </label>
                  <select
                    name="tourTimeSlot"
                    value={formData.tourTimeSlot}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select</option>
                    <option value="morning">Morning (9 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 3 PM)</option>
                    <option value="evening">Evening (3 PM - 5 PM)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Source of Information*
                  </label>
                  <select
                    name="sourceOfInfo"
                    value={formData.sourceOfInfo}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select</option>
                    <option value="website">Website</option>
                    <option value="social-media">Social Media</option>
                    <option value="friend">Friend/Relative</option>
                    <option value="advertisement">Advertisement</option>
                    <option value="newspaper">Newspaper</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-center pt-4 sm:pt-6">
                <button
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-2.5 sm:py-3 px-12 sm:px-16 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm sm:text-base"
                >
                  SUBMIT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Touch;