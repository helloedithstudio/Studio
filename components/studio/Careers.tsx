export default function Careers() {
  return (
    <section className="catalysts" aria-labelledby="community-title">
      <div className="catalysts__inner">
        <div className="catalysts__intro">
          <p className="catalysts__label">Edith Community</p>
          <h2 id="community-title" className="--delta" data-increment=".75">Bring your<br />unfinished<br />ideas.</h2>
          <p>Find someone to build with, talk through a bug or show a rough first draft. Everyone starts as a Catalyst. Over time, your contributions can earn you a place as a Maintainer.</p>
          <a href="https://edith-plum.vercel.app/" data-taxi-ignore="">Explore the community ↗</a>
        </div>
        <div className="catalysts__entry --delta" data-increment="1.35">
          <div className="catalysts__pass">
            <div className="catalysts__head"><strong>edith.</strong><span>Community entry</span></div>
            <h3>Catalyst</h3>
            <p>Join the Discord first, then finish your profile with Discord and GitHub within 24 hours.</p>
            <div className="catalysts__stub">
              <a className="catalysts__cta" href="https://edith-plum.vercel.app/join" data-taxi-ignore="">
                Become a Catalyst <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
