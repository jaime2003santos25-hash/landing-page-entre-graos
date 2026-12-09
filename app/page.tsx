import Image from 'next/image';
import MenuSection from './menu-section';
import { CartButton } from './cart';

export default function Home() {
  return (
    <>
      <a href="#conteudo" className="skip">Pular para o conteúdo</a>

      <div className="top">CAFÉ DE ORIGEM · PREPARADO NA HORA</div>

      <header className="site-header">
        <nav className="wrap nav" aria-label="Navegação principal">
          <a className="brand" href="#inicio" aria-label="Entre Grãos, início">
            <span className="brand-mark" aria-hidden="true">✳</span>entre grãos<span className="brand-dot" aria-hidden="true">.</span>
          </a>
          <div className="navlinks">
            <a href="#cardapio">Cardápio</a>
            <a href="#historia">Nossa essência</a>
            <a href="#visita" className="nav-cta">Conheça o espaço <span className="arrow" aria-hidden="true">↗</span></a>
            <CartButton />
          </div>
        </nav>
      </header>

      <main id="conteudo">
        <section className="wrap hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="eyebrow">Café especial, sem pressa</div>
            <h1 id="hero-title">A vida acontece<br />entre <em>pausas.</em></h1>
            <p className="lead">Um lugar para desacelerar, boas conversas e cafés feitos com cuidado. Chegue como você é. A gente cuida do resto.</p>
            <div className="actions">
              <a className="btn" href="#cardapio">Explore o cardápio <span className="arrow" aria-hidden="true">↗</span></a>
              <a className="text-link" href="#historia">Conheça nossa essência <span className="arrow" aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-foot">
              <span className="circle" aria-hidden="true">✳</span>
              <span>Para os dias corridos e os dias calmos.<br /><strong>Seu tempo, sua pausa.</strong></span>
            </div>
          </div>
          <div className="visual">
            <div className="hero-image-frame">
              <Image
                className="hero-image"
                src="/images/cafe-hero.jpg"
                alt="Cappuccino com arte no leite e um doce em uma mesa de madeira"
                fill
                sizes="(max-width: 800px) calc(100vw - 40px), 43vw"
                quality={75}
                priority
              />
              <span className="hero-image-glow" aria-hidden="true" />
            </div>
            <div className="stamp"><span>feito com</span>tempo<br />&amp; carinho</div>
          </div>
        </section>

        <div className="ticker" role="group" aria-label="Destaques da cafeteria" tabIndex={0}>
          <div className="ticker-track">
            <div className="ticker-group">
              <span>✳ &nbsp; café de origem</span>
              <i aria-hidden="true">✦</i>
              <span>feito com cuidado</span>
              <i aria-hidden="true">✦</i>
              <span>boas pausas</span>
              <i aria-hidden="true">✦</i>
              <span>sempre por perto</span>
              <i aria-hidden="true">✦</i>
            </div>
            <div className="ticker-group" aria-hidden="true">
              <span>✳ &nbsp; café de origem</span>
              <i aria-hidden="true">✦</i>
              <span>feito com cuidado</span>
              <i aria-hidden="true">✦</i>
              <span>boas pausas</span>
              <i aria-hidden="true">✦</i>
              <span>sempre por perto</span>
              <i aria-hidden="true">✦</i>
            </div>
          </div>
        </div>

        <MenuSection />

        <section className="section story" id="historia" aria-labelledby="historia-title">
          <div className="wrap story-inner scroll-reveal">
            <div className="story-image">
              <Image
                src="/images/cafe-preparo.jpg"
                alt="Barista prepara café filtrado em uma cafeteira de cerâmica"
                width={900}
                height={700}
                sizes="(max-width: 800px) calc(100vw - 40px), 42vw"
                quality={75}
                loading="lazy"
              />
              <div className="story-caption">O cuidado está nos detalhes.</div>
            </div>
            <div className="story-copy">
              <div className="eyebrow">Nossa essência</div>
              <h2 className="section-title" id="historia-title">Menos pressa.<br /><em>Mais presença.</em></h2>
              <p>Acreditamos que um bom café não precisa de ocasião especial. Só de bons grãos, mãos cuidadosas e um espaço onde você pode ser você.</p>
              <p>Entre conversas, ideias e silêncios, criamos um cantinho para transformar o cotidiano em algo especial.</p>
              <div className="story-points">
                <div className="point">Origem<small>Grãos selecionados</small></div>
                <div className="point">Cuidado<small>Do preparo à xícara</small></div>
                <div className="point">Presença<small>Em cada encontro</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="visit" id="visita" aria-labelledby="visita-title">
          <div className="visit-inner">
            <div className="eyebrow">Seu lugar à mesa</div>
            <h2 className="section-title" id="visita-title">Uma mesa pronta<br />para <em>você.</em></h2>
            <p className="visit-lead">Café passado com calma, fornadas ao longo do dia e um cantinho para conversas, leitura ou trabalho sem pressa.</p>
            <div className="visit-details" aria-label="Informações para visitar a Entre Grãos">
              <div className="visit-detail">
                <span>Onde estamos</span>
                <h3>Rua das Palmeiras, 128</h3>
                <p>Pinheiros · São Paulo, SP</p>
              </div>
              <div className="visit-detail">
                <span>Horários</span>
                <h3>Segunda a sexta</h3>
                <p>8h às 19h<br />Sábado e domingo, 9h às 17h</p>
              </div>
              <div className="visit-detail">
                <span>Um pouco mais</span>
                <h3>Fique à vontade</h3>
                <p>Wi-Fi, tomadas, mesas compartilhadas e opções feitas na hora.</p>
              </div>
            </div>
            <a
              className="btn"
              href="https://www.google.com/maps/search/?api=1&query=Rua+das+Palmeiras+128+Pinheiros+Sao+Paulo"
              target="_blank"
              rel="noreferrer"
            >
              Como chegar <span className="arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <a className="brand" href="#inicio" aria-label="Entre Grãos, início">
          <span className="brand-mark" aria-hidden="true">✳</span>entre grãos<span className="brand-dot" aria-hidden="true">.</span>
        </a>
        <div>Café de origem, feito com cuidado.</div>
        <div className="fine">Entre Grãos · Uma pausa boa faz parte do dia.</div>
      </footer>
    </>
  );
}