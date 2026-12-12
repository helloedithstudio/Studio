export default function Team() {
  return (
    <>
      <section className="component component--team team" data-component="team">
        <div className="container --xlarge --m-xxlarge">
          <div className="first">
            <div className="image --parallax">
              <img loading="eager" src="/assets/2026/01/edith_showcase.jpg" alt="The edith. wordmark on black marble" width="1920" height="940" />
            </div>
          </div>
          <div className="second --parallax">
            <div className="title --medium" data-increment="0.8">
              A note from Kevin
            </div>
            <div className="wysiwyg --xsmall" data-increment="0.8">
              <p>
                I started Edith Studio. I’ll be your point of contact, and if a project calls for another pair of hands, I’ll introduce you to the person joining us and explain their role.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
