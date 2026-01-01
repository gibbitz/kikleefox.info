import { useState } from "react"
import CarouselSlide from './CarouselSlide/CarouselSlide'
import './Carousel.css'

export default ({ slides, classSuffix }) => {
  const [currentSlide, setCurrentSlide] = useState();
  const selectSlideHandler = (slide) => () => {
    setCurrentSlide(slide);
    console.log(currentSlide, slide);
  }
  return (
    <ul className={`klf__carousel klf__carousel--${classSuffix}`}>
      {slides.map((slide, index) => (
        <li 
          key={`${slide.title}_${index}`}
          className={`klf__carousel__slot klf__carousel__slot--${classSuffix}`}
        >
          <CarouselSlide 
            classSuffix={classSuffix}
            selected={currentSlide} 
            details={slide}
            onSelect={selectSlideHandler(slide)}
            onClose={selectSlideHandler({})}
          />
        </li>
      ))}
    </ul>
  )
}