import React from 'react'
import Header from '../Header/Header'
import ProductGallery from '../ProductGallery/ProductGallery'
import OrderForm from '../OrderForm/OrderForm'
import MiniWalletCard from '../MiniWalletCard/MiniWalletCard'
import WalletAd from '../WalletAd/WalletAd'
import Footer from '../Footer/Footer'

export default function Root() {
  return (
    <div>
      <Header></Header>
      <div className='bg-[#fffaf6]'>
        <ProductGallery></ProductGallery>
        <MiniWalletCard></MiniWalletCard>
        <WalletAd></WalletAd>
      </div>

      <OrderForm></OrderForm>
      <Footer></Footer>

    </div>
  )
}
