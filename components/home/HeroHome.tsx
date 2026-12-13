import MotionStudies from './MotionStudies';

export default function HeroHome() {
  return (
    <>
      <section className="component component--hero-home hero-home" data-component="hero-home">
        <div className="container --wide">
          <h1 className="sr-only">Edith Studio — Creative minds and AI designing websites, identities and interactive demos</h1>
          <div className="first">
            <div className="left">
              <div className="image --delta">
                <img fetchPriority="low" width="200" height="333" src="/assets/2025/06/sculpture_home_2.png" data-src="/assets/2025/06/sculpture_home_2.png" alt="" />
              </div>
              <div className="wysiwyg --xsmall --delta" data-increment="0.8">
                <p>
                  Creative minds
                  <br />
                  working with AI.
                </p>
              </div>
            </div>
            <div className="center">
              <div className="image --delta --change-light">
                <img fetchPriority="low" width="200" height="200" src="/assets/2025/06/edith_web_element_01_2_1.gif" data-src="/assets/2025/06/edith_web_element_01_2_1.gif" alt="" />
              </div>
              <div className="image --delta --change-dark">
                <img fetchPriority="low" width="200" height="200" src="/assets/2025/06/edith_web_element_invert_01_2_1.gif" data-src="/assets/2025/06/edith_web_element_invert_01_2_1.gif" alt="" />
              </div>
              <div className="wysiwyg --xxsmall --delta" data-increment="1.2">
                <p>
                  An independent
                  <br />
                  design studio.
                </p>
              </div>
            </div>
            <div className="right">
              <div className="video --delta">
                <video preload="none" autoplay-onscroll="" loop playsInline muted aria-hidden="true">
                  <source src="/media/hero-art-small.mp4" media="(max-width: 1000px) and (prefers-reduced-motion: no-preference)" type="video/mp4" />
                  <source src="/media/hero-art.mp4" media="(prefers-reduced-motion: no-preference)" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
          <MotionStudies>
            <div className="title --medium --delta" data-increment="1">
              We give software
              <br />
              a voice, a face,
              <br />
              a way to move.
            </div>
          </MotionStudies>
          <div className="third">
            <div className="left --parallax">
              <div className="wysiwyg --xxlarge --delta" data-increment="0.8">
                <p>
                  Websites. Identities.
                  <br />
                  Demos you can touch.
                </p>
              </div>
              <div className="image --delta">
                <img fetchPriority="low" loading="lazy" width="720" height="840" src="/assets/2025/05/04_home.jpg" data-src="/assets/2025/05/04_home.jpg" alt="" />
              </div>
            </div>
            <div className="right --parallax" data-parallax="-205">
              <div className="image --delta --change-light">
                <img fetchPriority="low" loading="lazy" width="200" height="159" src="/assets/2025/06/edith_web_element_03_2.gif" data-src="/assets/2025/06/edith_web_element_03_2.gif" alt="" />
              </div>
              <div className="image --delta --change-dark">
                <img fetchPriority="low" loading="lazy" width="200" height="159" src="/assets/2025/06/edith_web_element_invert_03.gif" data-src="/assets/2025/06/edith_web_element_invert_03.gif" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
