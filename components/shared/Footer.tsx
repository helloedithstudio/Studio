import { RegionalFooter } from './Preferences';
import FooterLinks from '@/components/shared/FooterLinks';

export default function Footer() {
  return (
    <>
      <footer className="footer" id="footer" data-component="footer">
        <div className="container --xlarge --m-mlarge">
          <div className="footer__logo">
            <a href="/" className="logo --dark" aria-label="Go to Home page">
              <img src="/assets/2025/04/logo_white.svg" className="logo-white" alt="Go to Home page" width="100%" height="100%" />
            </a>
          </div>
          <div className="wysiwyg --small --text-left --na" data-increment="0.8">
            <p>
              What are you
              <br />
              working on?
              <br />
              <a className="link --text" href="/contact/" data-taxi-ignore="">
                Tell us about it.
              </a>
            </p>
          </div>
          <FooterLinks />
          <RegionalFooter />
          <div className="columns columns--bottom">
            <div className="item" />
            <div className="item">
              <div className="image shapes" aria-hidden="true">
                <img src="/assets/2025/05/01hero_frame.svg" alt="" width="100%" height="100%" />
                <span className="signature-parts"><i /><i /><i /></span>
              </div>
              <div className="copyright">
                <div className="wysiwyg --xxsmall --text-left --na" data-increment="0.8">
                  <p>
                    Edith Studio ©2026 edith. –
                    <a className="link --text" href="/legal-notice/" data-taxi-ignore="">
                      Legal Notice
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
