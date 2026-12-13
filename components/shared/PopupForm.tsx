import CalendlyFrame from '@/components/shared/CalendlyFrame';

export default function PopupForm() {
  return (
    <>
      <dialog id="studio-talk" aria-labelledby="talk-title" data-lenis-prevent="">
        <form method="dialog"><button aria-label="Close">×</button></form>
        <h2 id="talk-title">What are you working on?</h2>
        <p>I’m Kevin. A couple of lines about where you’re stuck is plenty.</p>
        <a href="mailto:hello.edithstudio@gmail.com"><span data-address="">hello.edithstudio@gmail.com</span> <span aria-hidden="true">↗</span></a>
        <button type="button" aria-live="polite" data-copy-email="">Copy email</button>
        <a href="https://calendly.com/hello-edithstudio/30min" target="_blank" rel="noopener noreferrer">Book 30 minutes with me <span aria-hidden="true">↗</span></a>
        <a className="brief-link" href="/start-a-project" data-taxi-ignore="">Prefer a few prompts? Start a project ↗</a>
        <span className="talk-pointer" aria-hidden="true" />
      </dialog>
      <div className="popup-form" id="popup-form">
        <div className="modal">
          <div className="popup-form__mask" />
          <div className="popup-form__inner">
            <div className="floating --bottomcenter">
              <i className="fa-solid fa-xmark closer" />
              <div className="scroll" data-lenis-prevent="">
                <CalendlyFrame />
              </div>
              <div className="gradient" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
