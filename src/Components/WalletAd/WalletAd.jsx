import React from 'react';
import img from '../../assets/wallet2.webp';

export default function WalletAd() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-sm text-gray-600 mb-2">Kazirhat Gallery</h1>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
                <img 
                  src={img} 
                  alt="Wallet" 
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            {/* Target Icon with Bengali Text */}
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-red-500"></div>
                  </div>
                </div>
              </div>
              <h2 className="text-4xl font-bold text-gray-800">কার জন্য?</h2>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">👨‍💼</span>
                <p className="text-xl text-gray-700">ব্যবসায়ী-আর্টিসম্যাথী</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-2xl">👰</span>
                <p className="text-xl text-gray-700">মুহিপী</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-2xl">💎</span>
                <p className="text-xl text-gray-700">ইউনিভার্সিটি কলেজ স্টুডেন্ট</p>
              </div>

              <p className="text-lg text-gray-600 mt-4 leading-relaxed">
                সবার হাতেই মানানসই, সবার পকেটেই ফিট্!
              </p>
            </div>

            {/* CTA Button */}
            <button className="bg-gradient-to-r from-purple-900 to-purple-800 hover:from-purple-800 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 mt-8">
              এখনই অর্ডার করুন
            </button>
          </div>
        </div>

        {/* Bottom Section - Pricing */}
        <div className="mt-16 text-center space-y-4">
          <div className="inline-block">
            <div className="relative">
              <h3 className="text-3xl font-bold text-gray-800 mb-2">
                রেগুলার প্রাইস - <span className="line-through text-red-500">৯০০৳</span>
              </h3>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-3">
            <span className="text-4xl">🔥</span>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              সীমিত-সময়ের অফার — মাত্র <span className="text-6xl">৬৫০৳</span>
            </h2>
          </div>

          <p className="text-xl text-gray-700 mt-4">
            (স্টুডেন্ট স্পেশাল অফারে পাচ্ছেন)
          </p>

          <p className="text-2xl font-semibold text-purple-900 mt-6">
            স্বল্প বাজেটে বড় ব্র্যান্ড ফিল—Kazirhat Gallery-র প্রতিষ্ঠিত।
          </p>
        </div>
      </div>
    </div>
  );
}