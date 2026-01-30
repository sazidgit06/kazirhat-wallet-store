import React from 'react'
import img from '../../assets/img1.jpg';

export default function MiniWalletCard() {
  return (
     <div className="min-h-screen p-4 md:p-8">
      <div className="text-center mb-20">
          <h1 className="text-sm text-gray-600 mb-2">Kazirhat Gallery</h1>
        </div>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content Section */}
          <div className="space-y-6">

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              কী আছে এই Mini-তে?
            </h1>

            {/* Features List */}
            <div className="space-y-4">
              {/* Feature 1 */}
              <div className="flex items-start gap-4">
                <div className="bg-purple-900 p-3 rounded-lg flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="6" width="18" height="13" rx="2" strokeWidth="2"/>
                    <path d="M3 10h18" strokeWidth="2"/>
                  </svg>
                </div>
                <p className="text-gray-800 text-md leading-relaxed pt-1">
                  ৭টি কার্ড স্লট – রাইডের Easy-Access-এ সবচেয়ে বেশি ব্যবহৃত কার্ডটি স্ট্যাট দেওয়া করুন।
                </p>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4">
                <div className="bg-purple-900 p-3 rounded-lg flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="6" width="18" height="13" rx="2" strokeWidth="2"/>
                    <path d="M3 10h18" strokeWidth="2"/>
                  </svg>
                </div>
                <p className="text-gray-800 text-md leading-relaxed pt-1">
                  একটি ডেডিকেটেড কয়েন + চাবি + সিম-পিন পকেট – ছোট দরকারি জিনিস এক জায়গায়।
                </p>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4">
                <div className="bg-purple-900 p-3 rounded-lg flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="6" width="18" height="13" rx="2" strokeWidth="2"/>
                    <path d="M3 10h18" strokeWidth="2"/>
                  </svg>
                </div>
                <p className="text-gray-800 text-md leading-relaxed pt-1">
                  ১টি ডুয়েলস্লট সেকশন – আইডি, রশিদ রা ভীড় করা কাগজ সাবধানে রাখুন।
                </p>
              </div>

              {/* Feature 4 */}
              <div className="flex items-start gap-4">
                <div className="bg-purple-900 p-3 rounded-lg flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="6" width="18" height="13" rx="2" strokeWidth="2"/>
                    <path d="M3 10h18" strokeWidth="2"/>
                  </svg>
                </div>
                <p className="text-gray-800 text-md leading-relaxed pt-1">
                  বিরাট ক্যাশ ক্যাপাসিটি – ৪০,০০০৳ সরাসরি ধরে, তবু শেষ মনালু না।
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-6">
              <button className="bg-purple-900 hover:bg-purple-800 text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
                এখনই অর্ডার করুন
              </button>
            </div>
          </div>

          {/* Right Image Section */}
          <div>
            <img src={img} alt="Mini Wallet" className="w-[403px] h-[500px] hover:scale-105 transition-transform duration-300 object-cover rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  )
}



