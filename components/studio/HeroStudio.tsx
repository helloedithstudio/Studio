export default function HeroStudio() {
  return (
    <>
      <section className="component component--hero-studio hero-studio" data-component="hero-studio">
        <div className="container --xlarge --m-medium">
          <div className="text-group">
            <h1 className="title --medium --delta" data-increment="0.8">
              An idea changes hands.
            </h1>
            <div className="wysiwyg --xsmall --delta" data-increment="0.8">
              <p>
                Edith Studio is the creative arm of Edith, a decentralised, autonomous community of developers run by maintainers and AI agents.
              </p>
              <p>
                A brief can be as small as one sentence from your customer. We sketch a reply, build it in code and put it back in your hands.
              </p>
            </div>
          </div>
          <div className="sticky">
            <div className="image">
              <svg className="--delta" data-increment="1.5" width="1395" height="433" viewBox="0 0 1395 433" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M215.853 432.045C334.961 432.045 431.518 335.488 431.518 216.38C431.518 97.2714 334.961 0.714844 215.853 0.714844C96.744 0.714844 0.1875 97.2714 0.1875 216.38C0.1875 335.488 96.744 432.045 215.853 432.045Z" fill="white" />
                <path d="M913.104 0.585938H481.518V432.172H913.104V0.585938Z" fill="white" />
                <path d="M1328.73 0.648915L963.104 366.273L1028.94 432.107L1394.56 66.4821L1328.73 0.648915Z" fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
