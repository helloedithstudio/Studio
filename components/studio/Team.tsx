export default function Team() {
  return (
    <>
      <section className="component component--team team" data-component="team">
        <div className="container --xlarge --m-xxlarge">
          <div className="first">
            <div className="image relay-track --delta" data-increment=".55">
              <img src="/work/relay-track.webp" srcSet="/work/relay-track-small.webp 880w, /work/relay-track.webp 1774w"
                sizes="(max-width: 768px) 100vw, 80vw" width="1774" height="887"
                alt="A chrome track connects folded paper, clockwork and a looping blue tube." />
              <svg viewBox="0 0 1774 887" aria-hidden="true">
                <defs>
                  <radialGradient id="marble" cx=".3" cy=".25" r=".77">
                    <stop stopColor="#ffbd63" />
                    <stop offset=".28" stopColor="#ff6917" />
                    <stop offset=".7" stopColor="#ff4200" />
                    <stop offset=".94" stopColor="#ae2208" />
                    <stop offset="1" stopColor="#ff762d" />
                  </radialGradient>
                </defs>
                <g className="relay-marble">
                  <ellipse cy="47" rx="21" ry="4" fill="#281300" opacity=".45" />
                  <circle r="46" fill="url(#marble)" />
                  <ellipse cx="-17" cy="-25" rx="10" ry="5" fill="#fff" opacity=".8" transform="rotate(-27 -17 -25)" />
                </g>
              </svg>
              <button type="button" className="relay-replay" aria-label="Replay the marble run">↻ Replay</button>
            </div>
          </div>
          <div className="second --parallax">
            <div className="title --medium --delta" data-increment="0.8">
              What if you tap twice?
            </div>
            <div className="wysiwyg --xsmall --delta" data-increment="0.8">
              <p>
                An AI agent repeats the double tap on a slow connection. A maintainer checks for one order, one charge and a receipt waiting when you reconnect.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
