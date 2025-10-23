import React, { useState } from 'react';

const Donation = () => {
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('');

  const predefinedAmounts = [500, 1000, 2500, 5000, 10000];

  const handleAmountSelect = (value) => {
    setSelectedAmount(value);
    setAmount(value);
    setCustomAmount('');
  };

  const handleCustomAmount = (value) => {
    setCustomAmount(value);
    setAmount(value);
    setSelectedAmount(null);
  };

  const handleInputChange = (e) => {
    setDonorInfo({
      ...donorInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!amount || amount <= 0) {
      alert('Please select or enter a valid donation amount');
      return;
    }

    if (!donorInfo.name || !donorInfo.email || !donorInfo.phone) {
      alert('Please fill in all required fields');
      return;
    }

    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }

    // Here you would integrate with your payment gateway
    console.log('Donation Details:', {
      amount,
      donorInfo,
      paymentMethod
    });

    // Example: Redirect to payment gateway
    if (paymentMethod === 'razorpay') {
      initiateRazorpay();
    } else if (paymentMethod === 'stripe') {
      initiateStripe();
    } else if (paymentMethod === 'paypal') {
      initiatePayPal();
    }
  };

  const initiateRazorpay = () => {
    // Razorpay integration example
    alert('Redirecting to Razorpay... (Integration pending)');
  };

  const initiateStripe = () => {
    // Stripe integration example
    alert('Redirecting to Stripe... (Integration pending)');
  };

  const initiatePayPal = () => {
    // PayPal integration example
    alert('Redirecting to PayPal... (Integration pending)');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Make a Difference Today
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your generous donation helps us provide quality education and support to students in need.
            Every contribution makes a meaningful impact.
          </p>
        </div>

        {/* Main Form */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <form onSubmit={handleSubmit}>
            {/* Amount Selection Section */}
            <div className="p-8 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
              <h2 className="text-2xl font-bold mb-6">Select Donation Amount</h2>
              
              {/* Predefined Amounts */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
                {predefinedAmounts.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleAmountSelect(value)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 ${
                      selectedAmount === value
                        ? 'bg-white text-green-600 scale-105 shadow-lg'
                        : 'bg-white/20 hover:bg-white/30 text-white'
                    }`}
                  >
                    ₹{value}
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Or Enter Custom Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 font-semibold text-lg">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => handleCustomAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 font-semibold text-lg focus:outline-none focus:ring-2 focus:ring-white"
                    min="1"
                  />
                </div>
              </div>

              {/* Selected Amount Display */}
              {amount && (
                <div className="mt-6 p-4 bg-white/20 rounded-lg">
                  <p className="text-sm font-medium">Donation Amount:</p>
                  <p className="text-3xl font-bold">₹{amount}</p>
                </div>
              )}
            </div>

            {/* Donor Information Section */}
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={donorInfo.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={donorInfo.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={donorInfo.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message (Optional)
                  </label>
                  <input
                    type="text"
                    name="message"
                    value={donorInfo.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Your message"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Section */}
            <div className="p-8 bg-gray-50">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Payment Method</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Razorpay */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-6 border-2 rounded-lg transition-all duration-300 ${
                    paymentMethod === 'razorpay'
                      ? 'border-green-600 bg-green-50 shadow-lg'
                      : 'border-gray-300 hover:border-green-400'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 mb-3 flex items-center justify-center bg-blue-600 rounded-lg">
                      <span className="text-white font-bold text-xl">RP</span>
                    </div>
                    <h3 className="font-semibold text-gray-900">Razorpay</h3>
                    <p className="text-xs text-gray-600 mt-1">UPI, Cards, Netbanking</p>
                  </div>
                </button>

                {/* Stripe */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('stripe')}
                  className={`p-6 border-2 rounded-lg transition-all duration-300 ${
                    paymentMethod === 'stripe'
                      ? 'border-green-600 bg-green-50 shadow-lg'
                      : 'border-gray-300 hover:border-green-400'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 mb-3 flex items-center justify-center bg-indigo-600 rounded-lg">
                      <span className="text-white font-bold text-xl">ST</span>
                    </div>
                    <h3 className="font-semibold text-gray-900">Stripe</h3>
                    <p className="text-xs text-gray-600 mt-1">Credit/Debit Cards</p>
                  </div>
                </button>

                {/* PayPal */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-6 border-2 rounded-lg transition-all duration-300 ${
                    paymentMethod === 'paypal'
                      ? 'border-green-600 bg-green-50 shadow-lg'
                      : 'border-gray-300 hover:border-green-400'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 mb-3 flex items-center justify-center bg-blue-500 rounded-lg">
                      <span className="text-white font-bold text-xl">PP</span>
                    </div>
                    <h3 className="font-semibold text-gray-900">PayPal</h3>
                    <p className="text-xs text-gray-600 mt-1">PayPal Account</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="p-8">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Proceed to Payment
              </button>

              <p className="text-center text-sm text-gray-600 mt-4">
                🔒 Your payment information is secure and encrypted
              </p>
            </div>
          </form>
        </div>

        {/* Impact Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-2">📚</div>
            <h3 className="font-bold text-lg mb-2 text-green-700">Education Support</h3>
            <p className="text-gray-600 text-sm">Help students access quality education</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-2">🏫</div>
            <h3 className="font-bold text-lg mb-2 text-green-700">Infrastructure</h3>
            <p className="text-gray-600 text-sm">Build better learning facilities</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-2">👨‍🎓</div>
            <h3 className="font-bold text-lg mb-2 text-green-700">Scholarships</h3>
            <p className="text-gray-600 text-sm">Support deserving students</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donation;