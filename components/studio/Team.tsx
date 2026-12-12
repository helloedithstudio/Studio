export default function Team() {
  return (
    <>
      <section className="component component--team team" data-component="team">
        <div className="container --xlarge --m-xxlarge">
          <div className="first">
            <div className="image --parallax">
              <img loading="eager" src="/assets/2026/01/edith_showcase.jpg" alt="Edith Studio wordmark on a dark background" width="1920" height="940" />
            </div>
          </div>
          <div className="second --parallax">
            <div className="title --medium" data-increment="0.8">
              Who signs off?
            </div>
            <div className="wysiwyg --xsmall" data-increment="0.8">
              <p>
                An agent can flag a broken link. It takes a person to ask where you expected it to go. A maintainer reviews the work with the people who built it before it reaches you.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
