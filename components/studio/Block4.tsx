export default function Block4() {
  return (
    <>
      <section className="component component--block-4 block-4" data-component="block-4">
        <div className="container --large">
          <div className="first --parallax" data-parallax="-80">
            <div className="wysiwyg --xsmall --delta" data-increment="0.8">
              <p>
                Say your inbox fills up with that question every Monday. That’s where we’d start.
              </p>
            </div>
          </div>
          <div className="second">
            <div className="image relay-hands --delta" data-increment="1.6">
              <img width="900" height="1050" src="/work/relay-hands.webp" alt="Two hands passing an orange marble across a cobalt paper collage" />
              <span aria-hidden="true" />
            </div>
            <div className="title --medium --delta" data-increment="0.8">
              Pass it on.
            </div>
          </div>
          <div className="third --parallax" data-parallax="-105">
            <div className="wysiwyg --xxlarge --delta" data-increment="0.8">
              <p>
                A designer sketches the moment after “Pay”.
                <br />
                A developer builds it. You switch off the Wi-Fi halfway through.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
