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
              Kevin Andrew, founder
            </div>
            <div className="wysiwyg --xsmall" data-increment="0.8">
              <p>
                Kevin designs and builds the interfaces you see in Selected Work. Open a project to see what went into it, or follow his credit to GitHub.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
