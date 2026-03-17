import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";

import { PhotoProvider, PhotoView } from "react-photo-view";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

import "react-photo-view/dist/react-photo-view.css";

import img1 from "../assets/gallery/Img1.png";
import img2 from "../assets/gallery/Img2.png";
import img3 from "../assets/gallery/Img3.png";
import img4 from "../assets/gallery/Img4.png";
import img5 from "../assets/gallery/Img5.png";
import img6 from "../assets/gallery/Img6.png";

const images = [img1, img2, img3, img4, img5, img6];

const Gallery = () => {
  return (
    <div className="gallerySection">

      
     <div className="leavesContainer">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className="leaf"></span>
        ))}
      </div>

      <h2 className="galleryTitle">Our Beautiful Moments</h2>

      

      <PhotoProvider>
        

        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
          effect="coverflow"
          centeredSlides={true}
          grabCursor={true}
          loop={true}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500 }}

          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 200,
            modifier: 2,
            slideShadows: false,
          }}

          slidesPerView={"auto"}
        >

          {images.map((img, index) => (
            <SwiperSlide key={index} className="coverSlide">
              <PhotoView src={img}>
                <img src={img} className="carouselImage" />
              </PhotoView>
            </SwiperSlide>
          ))}

        </Swiper>

      </PhotoProvider>

    </div>
  );
};

export default Gallery;