import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
   
      <div className="descriptionbox">
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews (122)</div>
        </div>
        <div className="descriptionbox-description">
            <p>Welcome to shopper, your ultimate destination for trendy, 
                high-quality apparel and accessories. We curate the best styles for women, men, and kids, making shopping simple and enjoyable.
                Explore our vast selection of fashion-forward products designed to suit every occasion and personality. 
                </p>
                <p>
                From casual wear to statement pieces, we have something just for you.
                At shopper, customer satisfaction is our top priority. Enjoy seamless browsing, secure checkout, and speedy delivery.
                Join thousands of happy customers who trust us to keep their wardrobe fresh and stylish all year round.
                </p>
        </div>
      </div>
   
  )
}

export default DescriptionBox
