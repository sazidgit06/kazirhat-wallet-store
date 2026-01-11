import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import wallet1 from '../../assets/wallet1.webp';
import wallet2 from '../../assets/wallet2.webp';
import wallet3 from '../../assets/wallet3.webp';
import wallet4 from '../../assets/wallet4.webp';
import wallet5 from '../../assets/wallet5.webp';
import wallet6 from '../../assets/wallet6.webp';
import wallet7 from '../../assets/wallet7.webp';
import wallet8 from '../../assets/wallet8.webp';
import wallet9 from '../../assets/wallet9.webp';
import wallet10 from '../../assets/wallet10.webp';
import wallet11 from '../../assets/wallet11.webp';
import wallet12 from '../../assets/wallet12.webp';
import wallet13 from '../../assets/wallet13.webp';
import wallet14 from '../../assets/wallet14.webp';
import wallet15 from '../../assets/wallet15.webp';
import wallet16 from '../../assets/wallet16.webp';
import wallet17 from '../../assets/wallet17.webp';

const ProductGallery = () => {
  const products = [
    { id: 1, image: wallet1, color: 'Brown' },
    { id: 2, image: wallet2, color: 'Black' },
    { id: 3, image: wallet3, color: 'Brown' },
    { id: 4, image: wallet4, color: 'Brown' },
    { id: 5, image: wallet5, color: 'Brown' },
    { id: 6, image: wallet6, color: 'Brown' },
    { id: 7, image: wallet7, color: 'Brown' },
    { id: 8, image: wallet8, color: 'Brown' },
    { id: 9, image: wallet9, color: 'Brown' },
    { id: 10, image: wallet10, color: 'Brown' },
    { id: 11, image: wallet11, color: 'Brown' },
    { id: 12, image: wallet12, color: 'Brown' },
    { id: 13, image: wallet13, color: 'Brown' },
    { id: 14, image: wallet14, color: 'Brown' },
    { id: 15, image: wallet15, color: 'Brown' },
    { id: 16, image: wallet16, color: 'Brown' },
    { id: 17, image: wallet17, color: 'Brown' },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Extreme Mini - Kazirhat Element Series
        </h2>
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="border rounded-lg p-6 hover:shadow-lg transition">
                <img src={product.image} alt={product.color} className="w-full" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ProductGallery;