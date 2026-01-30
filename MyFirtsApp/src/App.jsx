import { useRef } from "react";
import "./index.css";
import useFadeIn from "./hooks/useFadeIn";

function App() {
  const headerRef = useRef();
  const aboutRef = useRef();
  const reservationRef = useRef();
  const footerRef = useRef();

  const headerVisible = useFadeIn(headerRef);
  const aboutVisible = useFadeIn(aboutRef);
  const reservationVisible = useFadeIn(reservationRef);
  const footerVisible = useFadeIn(footerRef);

  return (
    <div className="page">
      <header
        ref={headerRef}
        className={`header ${headerVisible ? "fade-in" : "hidden"}`}
      >
        <div className="header__content--container">
          <nav className="nav">
            <ul className="nav__links">
              <li>
                <a href="#about" className="nav__link">
                  Acerca de nosotros
                </a>
              </li>
              <li>
                <a href="#reservation" className="nav__link">
                  Obten Asesoria
                </a>
              </li>
              <li>
                <a href="#footer" className="nav__link">
                  Redes Sociales
                </a>
              </li>
            </ul>
          </nav>
          <h1 className="header__title">
            <span className="header__span-accent">
              Venta y mantenimiento especializado en tecnología médica.
            </span>
            PCJ Representaciones Médicas.
          </h1>
          <p className="header__description">
            Nos alegra recibirte. Nuestro compromiso es ofrecerte insumos
            médicos de calidad y servicios de reparación confiables.
          </p>
          <img
            src="/images/PCJ__LOGO--TWO.png"
            alt="Logo PCJ Representaciones Médicas"
            className="header__image"
          />
          <div className="header__footer">
            <div>
              <p className="header__paragraph">Horario:</p>
              <p className="header__paragraph">
                Lunes a Viernes (de 10:00h a 19:00h)
              </p>
              <p className="header__paragraph">
                Sábados y Domingos (de 11:00h a 18:00h)
              </p>
            </div>
            <p className="header__paragraph">Quito y Antisana en Sangolqui</p>
          </div>
        </div>
      </header>

      <main className="content">
        <section
          ref={aboutRef}
          className={`about ${aboutVisible ? "fade-in" : "hidden"}`}
          id="about"
        >
          <h2 className="about__title">OFICINAS</h2>
          <p className="about__subtitle">ubicacion de nuestros headquarters</p>

          <div className="about__videos">
            <div className="about__video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1994.8748724835843!2d-78.44692638029406!3d-0.3359276802190708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d5bce6a097587f%3A0x39e927ca403ba116!2sQuito%20%26%20Antizana%2C%20171103%20Sangolqu%C3%AD!5e0!3m2!1sen!2sec!4v1766150960097!5m2!1sen!2sec"
                width="600"
                height="450"
                style={{ borderRadius: "20px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="about__iframe"
              />

              <div className="about__video-captions">
                <h3 className="about__video-caption">REFERENCIAS</h3>
              </div>
            </div>
            <div className="about__company-container">
              <h3 className="about__company-caption">Nuestra mision</h3>
              <p className="about__company">
                En PCJ Representaciones Médicas, contamos con más de 10 años de
                experiencia en la venta y reparación de insumos médicos. Nuestro
                compromiso es brindar productos de alta calidad y servicios
                confiables para apoyar a los profesionales de la salud en su
                labor diaria.
              </p>
            </div>
          </div>
        </section>

        <section
          ref={reservationRef}
          className={`reservation ${reservationVisible ? "fade-in" : "hidden"}`}
          id="reservation"
        >
          <h1 className="reservation__title">
            Descubre más y obtén la asesoría que necesitas
          </h1>
          <button
            className="reservation__button-redirect"
            onClick={() =>
              (window.location.href = "../starter-code/htmls/signup.html")
            }
          >
            productos y servicios
          </button>
          <p className="reservation__text">
            Conoce todas nuestras ofertas de venta y solicita una cotización del
            producto o servicio que necesites. Si tienes alguna duda, consulta o
            requieres asistencia personalizada, nuestro chatbot está disponible
            para ayudarte en cualquier momento.
          </p>
        </section>
      </main>

      <footer
        ref={footerRef}
        className={`footer ${footerVisible ? "fade-in" : "hidden"}`}
        id="footer"
      >
        <div className="footer__content">
          <div className="footer__content-left">
            <div className="footer__circle"></div>
          </div>
          <div className="footer__social">
            <h3 className="footer__social-heading">Redes sociales</h3>
            <ul className="footer__list">
              <li className="footer__list-item">
                <a href="#" className="footer__social-link">
                  <img
                    src="/images/facebook_white.svg"
                    alt="logo-Facebook"
                    className="footer__social-icon"
                  />
                  Facebook
                </a>
              </li>
              <li className="footer__list-item">
                <a href="#" className="footer__social-link">
                  <img
                    src="/images/instagram_white.svg"
                    alt="logo-Instagram"
                    className="footer__social-icon"
                  />
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer__copyright">© 2025 Patricio Cajiao</p>
      </footer>
    </div>
  );
}

export default App;
