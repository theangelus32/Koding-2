import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function ProjectCarousel() {
  return (
    <section className="py-20 bg-green-200">
      <Swiper spaceBetween={20} slidesPerView={1}>

        <SwiperSlide>
          <div className="p-6 bg-white rounded-xl">
            <h3>E-Commerce</h3>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="p-6 bg-white rounded-xl">
            <h3>LMS</h3>
          </div>
        </SwiperSlide>

      </Swiper>
    </section>
  );
}