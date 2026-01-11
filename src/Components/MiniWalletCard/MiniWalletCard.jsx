import React from 'react'
import img from '../../assets/wallet1.webp'

export default function MiniWalletCard() {
  return (
     <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content Section */}
          <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-8">
              <div className="w-12 h-12 bg-amber-900 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-amber-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
              <span className="text-amber-900 font-medium">কাবিলা কালার</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              কী আছে এই Mini-তে?
            </h1>

            {/* Features List */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-amber-900 rounded flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-100" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4z" />
                  </svg>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  ৭টি কার্ড স্লট – হাইবের Easy-Access-এ সবচেয়ে বেশি ব্যবহৃত কার্ডটি রাইটসাইট রেখে কম্বিনা
                </p>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-amber-900 rounded flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-100" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4z" />
                  </svg>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  একটি ডেডিকেটেড কয়েন + চাবি + সিম-পিন পকেট – ছোট দরকারি জিনিস এক জায়গায়।
                </p>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-amber-900 rounded flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-100" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4z" />
                  </svg>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  ২টি ডকুমেন্ট সেকশন – আইডিটি, রশিদ বা ইজি করা কাগজ সাবধানে রাখুনা।
                </p>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-amber-900 rounded flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-100" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4z" />
                  </svg>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  বিরাট ক্যাশ ক্যাপাসিটি – ৪০,০০০ ৮সংজে ধরে, তবু শেইপ বদলায় না।
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <button className="bg-amber-900 hover:bg-amber-800 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl mt-8">
              এখনই অর্ডার করুন
            </button>
          </div>

          {/* Right Image Section */}
          <div>
            <img src={img} alt="ক্যাশব্যাক মিনি ওয়ালেট - বাদামী" />
          </div>
        </div>
      </div>
    </div>
  )
}



