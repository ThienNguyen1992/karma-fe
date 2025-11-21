import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "../assets/imageGallery.css";

const ImageGallery = ({ images }) => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      loop={true}
      pagination={{
        clickable: true,
      }}
      navigation={false}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      className="s_Product_carousel"
    >
      {images &&
        images.length > 0 &&
        images.map((image) => (
          <SwiperSlide key={image.id} className="single-prd-item">
            <img
              src={image.imagePath}
              alt={image.altText}
              style={{ width: "100%", display: "block" }}
            />
          </SwiperSlide>
        ))}
    </Swiper>
  );
};

export default ImageGallery;
