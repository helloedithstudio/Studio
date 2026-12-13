export default function Careers() {
  return (
    <section className="catalysts" aria-labelledby="community-title">
      <div className="catalysts__inner">
        <div className="catalysts__intro">
          <p>Edith Community</p>
          <h2 id="community-title">A legion of builders.</h2>
          <p>Bring a half-built idea. Find someone to try it with. Everyone at Edith starts as a Catalyst.</p>
          <a href="https://edith-plum.vercel.app/" data-taxi-ignore="">Explore Edith ↗</a>
        </div>
        <div className="catalysts__entry studio-layer">
          <a className="catalysts__pass" href="https://edith-plum.vercel.app/waitlist" data-taxi-ignore="">
            <span className="catalysts__seal" aria-hidden="true">
              <img src="/assets/2025/04/logo_white.svg" alt="" width="773" height="238" loading="lazy" />
            </span>
            <span className="catalysts__edge" aria-hidden="true">Edith Community</span>
            <span className="catalysts__cta">Become a <strong>Catalyst ↗</strong></span>
          </a>
        </div>
      </div>
    </section>
  );
}
