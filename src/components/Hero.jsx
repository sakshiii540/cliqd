import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import { Navigation, Autoplay } from "swiper/modules"
import hero0 from '../assets/hero0.png'
import hero1 from '../assets/hero1.png'



const Hero = () => {
  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      navigation
      autoplay={{ delay: 1500 }}
      loop={true}
    >
      <SwiperSlide>
        <img src={hero0} alt="" className='hero0' />
      </SwiperSlide>

      <SwiperSlide>
        <img src={hero1} alt="" className='hero1' />
      </SwiperSlide>
    </Swiper>
  )
}

export default Hero
