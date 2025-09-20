import React from 'react'
import { useState } from 'react'
import shoesImage1 from "/images/image-product-1.jpg"
 import shoesImage2 from "/images/image-product-2.jpg"
 import shoesImage3 from "/images/image-product-3.jpg"
 import shoesImage4 from "/images/image-product-4.jpg"
import firstShoesImage from "/images/image-product-1-thumbnail.jpg"
import secondShoesImage from "/images/image-product-2-thumbnail.jpg"
import thirdShoesImage from "/images/image-product-3-thumbnail.jpg"
import fourthShoesImage from "/images/image-product-4-thumbnail.jpg"
import { ShoppingCartIcon } from 'lucide-react'


const Main = () => {
  const[increaseNum, setIncreaseNum] = useState(1)
  const[totalPrice , setTotalPrice] = useState(250);
  
 
  const increaseNumer = ()=>{//when i click then the price would change then 2 would be 300 dolar should i use useState
    setIncreaseNum((prev)=>{
      setTotalPrice(totalPrice + 250);
      return prev + 1;
    })
   
  }
  const decreaseNumer = ()=>{
    setIncreaseNum((prev)=> {
      setTotalPrice(totalPrice - 250);
      return   prev - 1
    })
    
  }

  
  const shoesCollectionImagesB = [
    {
      id: 0,
      image: shoesImage1
    },{
      id: 1,
      image: shoesImage2
    },{
      id:2,
      image: shoesImage3
    },{
      id: 3,
      image : shoesImage4
    }
  ]
  const[currentImage, setCurrentImage] = useState(shoesCollectionImagesB[0].image)
  const[activeId,setActiveId] = useState(0);
  const toggleImages = (id)=>{
         const selectImage = shoesCollectionImagesB.find((image)=> image.id === id)
     setCurrentImage(selectImage.image);
     setActiveId(id);
  }
 
  const shoesCollectionImages = [firstShoesImage, secondShoesImage, thirdShoesImage, fourthShoesImage]
  return (
    <>
      <section className='shoes-pic flex flex-col gap-4 basis-[35%]  ' >
        <figure>
        <img 
          src={currentImage} 
          className="w-full rounded-xl max-w-sm  shadow-[-12px_6px_6px_rgba(160,120,20,0.3)]" 
          alt="Sneakers that is on sale now" 
          loading='lazy' 
        />
        </figure>
        <div className='shoesCollection grid grid-cols-4 gap-4 w-full' >
          {shoesCollectionImages.map((shoecollection, id) => ( 
            <button key={id} className={`cursor-pointer ${activeId == id ? "border-2 border-amber-200" : ""}`}  onClick={()=> toggleImages(id)} >
            <img  
              className={`w-full rounded drop-shadow-amber-800 `} 
              src={shoecollection} 
              alt="all the shoes collection items" 
              loading='lazy' 
            />
            </button>
          ))}
        </div>
      </section>
      <section className='shoes-details '>
        <article>
        <h1 className='companyName font-semibold opacity-75 mb-2  '>SNEAKER COMPANY</h1>
        <h2 className='font-bold text-3xl'>Fall Limited Edition  <span className='block'>Sneakers</span></h2>
        <div className='sneaker-information my-8  text-gray-700 font-semibold'>
        <p>
          These low proficient sneakers is best casual wearing,
          <span className='block'> go with friend you can wear them, go with family,</span> 
          for casual this is the best choice that you get 
        </p>
        </div>
        <div className='price-details flex flex-col  gap-4  '>
          <div className='deals flex  gap-8 '>
          <p className='font-bold text-3xl'>{`${(totalPrice * 0.5).toFixed(2)}$`}</p> 
          <p className='sneaker-deals bg-black text-white font-bold px-2  text-center rounded-sm pt-1 w-12 h-8 mt-1'>50%</p>
          </div>
          <p className='actual-price line-through text-gray-600 font-semibold'>{`${totalPrice.toFixed(2)}$`}</p>
        </div>
        <div className="adding-pair-sneaker flex items-center gap-4">
  
  <div className="sneker-price-more flex items-center gap-12 font-bold text-lg bg-amber-100 px-4 py-1  rounded-lg">
    <button className="text-2xl text-amber-500 cursor-pointer" onClick={increaseNumer} disabled={increaseNum === 5 }>+</button>
    <p >{increaseNum}</p>
    <button className="text-2xl text-amber-400 cursor-pointer" onClick={decreaseNumer} disabled={increaseNum === 1}>-</button>
  </div>

  
  <button className="add-to-cart-btn flex items-center cursor-pointer bg-amber-400 px-6 rounded-lg text-white font-bold py-3 hover:bg-amber-300">
    <ShoppingCartIcon size={20} className="inline mr-2"/>
    Add To Cart
  </button>
</div>

        </article>
      </section>

    </>
  )
}

export default Main
