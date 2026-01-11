import React, { useState } from 'react';
import { ShoppingCart, Lock } from 'lucide-react';

export default function OrderForm() {
  const [selectedProducts, setSelectedProducts] = useState({
    green: true,
    wine: false,
    black: false
  });
  
  const [quantities, setQuantities] = useState({
    green: 1,
    wine: 1,
    black: 1
  });
  
  const [selectedShipping, setSelectedShipping] = useState('dhaka-city');
  
  const products = [
    { id: 'green', name: 'Element Series Mini Wallet (Olive Green)', nameBn: 'এলিমেন্ট সিরিজ মিনি ওয়ালেট (অলিভ গ্রিন)', price: 930, stock: 'অলিমিট স্টক', premium: true },
    { id: 'wine', name: 'Element Series Mini Wallet (Red Wine)', nameBn: 'এলিমেন্ট সিরিজ মিনি ওয়ালেট (রেড ওয়াইন)', price: 810, stock: 'শেষ ৩টি', premium: false },
    { id: 'black', name: 'Element Series Mini Wallet (Black)', nameBn: 'এলিমেন্ট সিরিজ মিনি ওয়ালেট (ব্ল্যাক)', price: 810, stock: 'শেষ ২টি', premium: false }
  ];
  
  const shippingOptions = [
    { id: 'dhaka-suburban', label: 'ঢাকার শহরের ভিতরে (তেজগাঁও ঢাকা)', price: 70 },
    { id: 'dhaka-city', label: 'ঢাকা বাড়িতে (তেজগাঁও ঢাকা)', price: 130 },
    { id: 'outside-dhaka', label: 'ঢাকা বেরিয়ে যাওয়া (তেজগাঁও ঢাকা)', price: 100 }
  ];

  const toggleProduct = (id) => {
    setSelectedProducts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const updateQuantity = (id, delta) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, prev[id] + delta)
    }));
  };

  const calculateSubtotal = () => {
    return products.reduce((sum, product) => {
      if (selectedProducts[product.id]) {
        return sum + (product.price * quantities[product.id]);
      }
      return sum;
    }, 0);
  };

  const getShippingPrice = () => {
    const option = shippingOptions.find(opt => opt.id === selectedShipping);
    return option ? option.price : 0;
  };

  const subtotal = calculateSubtotal();
  const shippingPrice = getShippingPrice();
  const total = subtotal + shippingPrice;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg border-4 border-gray-800 p-8">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
          অর্ডার করতে নিচের ফর্মটি সঠিক ভাবে পূরণ করুন।
        </h1>

        <p className="text-center text-gray-600 mb-8">
          কোনটা কোনটা নিবেন নিচে থেকে পছন্দ করুন
        </p>

        {/* Product Selection */}
        <div className="space-y-4 mb-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className={`border-2 rounded-lg p-4 flex items-center gap-4 ${
                selectedProducts[product.id] ? 'border-orange-400 bg-orange-50' : 'border-gray-200'
              }`}
            >
              <input
                type="checkbox"
                checked={selectedProducts[product.id]}
                onChange={() => toggleProduct(product.id)}
                className="w-5 h-5 text-orange-500"
              />
              <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                <div className={`w-12 h-12 rounded ${
                  product.id === 'green' ? 'bg-green-700' : 
                  product.id === 'wine' ? 'bg-red-900' : 
                  'bg-black'
                }`}></div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-800">{product.name}</h3>
                  {product.premium && (
                    <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded">
                      PREMIUM
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">স্টকঃ {product.stock}</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => updateQuantity(product.id, -1)}
                  className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100"
                >
                  -
                </button>
                <input 
                  type="text" 
                  value={quantities[product.id]}
                  readOnly
                  className="w-12 text-center border border-gray-300 rounded"
                />
                <button 
                  onClick={() => updateQuantity(product.id, 1)}
                  className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <div className="text-right font-semibold text-gray-800 min-w-[80px]">
                {product.price}.00৳
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Billing & Shipping */}
          <div>
            <h2 className="text-xl font-bold mb-4">BILLING & SHIPPING</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  আপনার নাম লিখুন <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  defaultValue=""
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Country / Region <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>Bangladesh</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  আপনার সম্পূর্ণ ঠিকানা লিখুন <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  defaultValue=""
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  আপনার ফোন নাম্বার লিখুন <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  defaultValue=""
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <h3 className="font-bold mb-3">SHIPPING</h3>
                <div className="space-y-2">
                  {shippingOptions.map((option) => (
                    <label 
                      key={option.id}
                      className="flex items-center justify-between p-3 border border-gray-300 rounded cursor-pointer hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value={option.id}
                          checked={selectedShipping === option.id}
                          onChange={(e) => setSelectedShipping(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">{option.label}</span>
                      </div>
                      <span className="font-semibold">{option.price}.00৳</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Your Order */}
          <div>
            <h2 className="text-xl font-bold mb-4">YOUR ORDER</h2>
            
            <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex justify-between mb-4 pb-4 border-b">
                <span className="font-semibold">Product</span>
                <span className="font-semibold">Subtotal</span>
              </div>
              
              {products.filter(p => selectedProducts[p.id]).map((product) => (
                <div key={product.id} className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                    <div className={`w-8 h-8 rounded ${
                      product.id === 'green' ? 'bg-green-700' : 
                      product.id === 'wine' ? 'bg-red-900' : 
                      'bg-black'
                    }`}></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{product.name}</p>
                    <p className="text-xs text-gray-500">× {quantities[product.id]}</p>
                  </div>
                  <span className="font-semibold">{product.price * quantities[product.id]}.00৳</span>
                </div>
              ))}
              
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">{subtotal}.00৳</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{total}.00৳</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg p-4 mb-4">
              <h3 className="font-bold mb-2">ক্যাশ অন ডেলিভারি</h3>
              <p className="text-sm text-gray-600">
                পণ্য হাতে পেয়ে পণ্যের মূল্য পরিশোধ করুন।পেয়ে কার্যক্রম পেমেন্ট করুন আমাদের অনলাইন শপ সেরা কারণ সরাসরি বিশেষ করুন দায়িত্ব বৈজ্ঞানিক কারণ আমাদের হয়
              </p>
            </div>

            <button className="w-full bg-gradient-to-r from-purple-900 to-purple-800 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:from-purple-800 hover:to-purple-700 transition">
              <Lock size={20} />
              অর্ডার কনফার্ম করুন {total}.00৳
            </button>

            <p className="text-xs text-gray-600 mt-4">
              Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.
            </p>
          </div>
        </div>

        {/* Footer Message */}
        <div className="mt-8 text-center">
          <p className="text-lg font-bold text-gray-800">
            🛡️ ৪৮-ঘণ্টা রিপ্লেসমেন্ট গ্যারান্টি।
          </p>
          <p className="text-lg font-bold text-gray-800">
            মার্কেটপ্লেসটাচারিং ক্রান্তি পণ্ণে ১দিনের মধ্যে ক্রি রিপ্লেসমেন্টে।
          </p>
        </div>
      </div>
    </div>
  );
}