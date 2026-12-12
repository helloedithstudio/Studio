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
          <a className="catalysts__pass" href="https://edith-plum.vercel.app/join" data-taxi-ignore="">
            <span className="catalysts__sky" aria-hidden="true">
              <img src="/studio/galaxy.webp" alt="" width="540" height="540" loading="lazy" />
            </span>
            <span className="catalysts__edge" aria-hidden="true">edith. &nbsp; / &nbsp; community</span>
            <span className="catalysts__cta">Become a <strong>Catalyst ↗</strong></span>
          </a>
        </div>
      </div>
    </section>
  );
}
