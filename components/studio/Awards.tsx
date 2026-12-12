export default function Awards() {
  return (
    <>
      <section className="component component--awards awards" data-component="awards">
        <div className="container --large --m-xxlarge">
          <div className="first --parallax">
            <div className="wysiwyg --xsmall" data-increment="0.8">
              <p>
                house rules
              </p>
            </div>
            <div className="wysiwyg --xxlarge" data-increment="0.8">
              <p>
                Nothing ships unchallenged.
                <br />
                Every claim comes with a source.
                <br />
                If the honest answer is no, we say no.
              </p>
            </div>
          </div>
          <div className="second --parallax" data-parallax="-75">
            <div className="wysiwyg --xsmall" data-increment="0.8">
              <p>
                Before we hand anything over, we try the awkward cases. What if the connection drops halfway through? Can you pick up where you left off?
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
