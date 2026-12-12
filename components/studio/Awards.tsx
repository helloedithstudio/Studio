export default function Awards() {
  return (
    <>
      <section className="component component--awards awards" data-component="awards">
        <div className="container --large --m-xxlarge">
          <div className="first --parallax">
            <div className="wysiwyg --xsmall --delta" data-increment="0.8">
              <p>
                house rules
              </p>
            </div>
            <div className="wysiwyg --xxlarge --delta" data-increment="0.8">
              <p>
                Question the first draft.
                <br />
                Give credit by name.
                <br />
                Teach what you learn.
              </p>
            </div>
          </div>
          <div className="second --parallax" data-parallax="-75">
            <div className="wysiwyg --xsmall --delta" data-increment="0.8">
              <p>
                A fix can help one shop. Write down how you found it, and the next person in Edith has a place to start. Private details stay with the client.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
