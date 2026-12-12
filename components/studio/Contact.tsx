export default function Contact() {
  return (
    <>
      <section className="component component--contact contact" data-component="contact">
        <div className="container --large">
          <div className="text-group">
            <div className="wysiwyg --xsmall" data-increment="0.8">
              <p>
                A screenshot, a sketch,
                <br />
                or a question you keep getting.
              </p>
            </div>
            <h2 className="title --medium" data-increment="0.8">
              You can start with the messy version.
            </h2>
            <div className="wysiwyg --xsmall" data-increment="0.8">
              <p>
                Send it to me,
                <br />
                or we can talk it through.
              </p>
            </div>
          </div>
          <a href="/contact/" className="link --xlarge" data-taxi-ignore="">
            <div className="text">
              let’s talk
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
