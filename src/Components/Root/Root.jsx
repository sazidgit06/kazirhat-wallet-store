import React from 'react'
import Header from '../Header/Header'
import ProductGallery from '../ProductGallery/ProductGallery'
import OrderForm from '../OrderForm/OrderForm'
import MiniWalletCard from '../MiniWalletCard/MiniWalletCard'
import WalletAd from '../WalletAd/WalletAd'

export default function Root() {
  return (
    <div>
      <Header></Header>
      <ProductGallery></ProductGallery>
      <MiniWalletCard></MiniWalletCard>
      <WalletAd></WalletAd>
      <OrderForm></OrderForm>
      
    </div>
  )
}
