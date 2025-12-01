import React from 'react'

import "./slider.css"

import Carousel from 'react-bootstrap/Carousel';
import fifa24 from '../sliderimages/fifa24.jpg';
import ul from "../sliderimages/coolllpl.jpg"
import cool from "../sliderimages/cool.jpg";
import fifa25 from "../sliderimages/fifa25.avif";
import or from "../sliderimages/or.jpg";
import orr from "../sliderimages/orr.jpg";
import up from "../sliderimages/up.webp";




function Slider() {
  return (
    <Carousel fade interval={3000}>
      
      {/* SLIDE 1 */}
      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src={fifa24}
          alt="/images/slide2.jpg"
        />

        <Carousel.Caption>
          <h3>A new era begins. Build your dream squad in Ultimate Team 24.</h3>
          <p>Step onto the pitch with total control and realism like never before. Build your dream squad, develop your players, and rise through the ranks in Ultimate Team. Whether you’re scoring last-minute winners or crafting perfect plays, every match is a chance to create your legacy</p>
          <div className='buttons'>
            <button className='button'>see more</button>
            <button className='button'>subscribe </button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>

      {/* SLIDE 2 */}
      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src={ul}
          alt="Latest Packs"
        />
        <Carousel.Caption>
          <h3>The Beautiful Game, Reimagined.</h3>
          <p>FIFA 24 pushes boundaries with enhanced mechanics and next-generation realism. Jump into Ultimate Team, master skill moves, and write your own legacy on the world stage</p>
          <div className='buttons'>
            <button className='button'>see more</button>
            <button className='button'>subscribe </button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>

      {/* SLIDE 3 */}
      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src={cool}
          alt="Squad Builder"
        />
        <Carousel.Caption>
          <h3>Step Into the Future of Football.</h3>
          <p>FIFA 24 brings the next level of realism to the pitch with smarter AI, dynamic gameplay, and stunning visuals. Build your Ultimate Team, compete in global tournaments, and experience football like never before with every pass, tackle, and celebration feeling truly alive.</p>
          <div className='buttons'>
            <button className='button'>see more</button>
            <button className='button'>subscribe </button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>

            {/* SLIDE 4 */}
      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src={fifa25}
          alt="Squad Builder"
        />
        <Carousel.Caption>
          <h3>Build Your Dream Team</h3>
          <p>Use chemistry links and powerful players.</p>
          <div className='buttons'>
            <button className='button'>see more</button>
            <button className='button'>subscribe </button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>


            {/* SLIDE 5 */}
      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src={or}
          alt="Squad Builder"
        />
        <Carousel.Caption>
          <h3>A Celebration of Brilliance</h3>
          <p>Use chemistry links and powerful players.</p>
          <div className='buttons'>
            <button className='button'>see more</button>
            <button className='button'>subscribe </button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>



            {/* SLIDE 6 */}
      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src={orr}
          alt="Squad Builder"
        />
        <Carousel.Caption>
          <h3>The Golden Prize of Football Royalty.</h3>
          <p>Use chemistry links and powerful players.</p>
          <div className='buttons'>
            <button className='button'>see more</button>
            <button className='button'>subscribe </button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>



            {/* SLIDE 7*/}
      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src={up }
          alt="Squad Builder"
        />
        <Carousel.Caption>
          <h3>Build Your Dream Team</h3>
          <p>Use chemistry links and powerful players.</p>
                    <div className='buttons'>
            <button className='button'>see more</button>
            <button className='button'>subscribe </button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>

    </Carousel>
  );
}

export default Slider;
