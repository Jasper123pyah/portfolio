import '@fontsource-variable/archivo/wdth.css';
import './site.scss';
import {Shader} from './components/Shader.tsx';
import {BIRTH_DATE, beforeSoftware, contactLine, intro, links, path, tagline, work} from './content.ts';
import {ageOn, useLocalTime} from './hooks.ts';
import portrait from './assets/images/portrait.webp';

// A loud poster in the colours of ink dropped in water: cyan,
// violet and pink on deep navy. Flowing colour behind a name set as large as
// the screen allows, then one flat colour per section.
const App = () => {
  const time = useLocalTime();
  const age = ageOn(BIRTH_DATE);

  return (
    <div className={'site'}>
      <header className={'hero'}>
        <Shader
          className={'hero__shader'}
          shader={'strata'}
          quality={{dpr: [1, 1.5]}}
          params={{
            speed: 0.5,
            scale: 0.9,
            warp: 1.15,
            layers: 9,
            relief: 0.85,
            edgeLight: 1.1,
            seed: 7,
            vignette: 0,
            vibrancy: 0.95,
            colorA: '#3f2ab0',
            colorB: '#20a4c8',
            colorC: '#e8457f',
          }}
          standIn={<div className={'stand-in stand-in--strata'}/>}
        />

        <div className={'hero__top'}>
          <p className={'chip'}>CTO at 2 Escape</p>
          <nav className={'chip chip--nav'} aria-label={'Sections'}>
            <a href={'#work'}>Work</a>
            <a href={'#path'}>Path</a>
            <a href={'#contact'}>Contact</a>
          </nav>
        </div>

        <h1>
          <span>Jasper</span>{' '}
          <span>van den</span>{' '}
          <span>Meiracker</span>
        </h1>

        <div className={'hero__bottom'}>
          <p className={'chip'}>{tagline}</p>
          <p className={'chip chip--time'}>Boxmeer, NL <time>{time}</time></p>
        </div>
      </header>

      <main>
        <section id={'now'} className={'band band--cyan'}>
          <div className={'wrap now'}>
            <div className={'now__text'}>
              <h2>Now</h2>
              <p className={'lead'}>{intro.lead}</p>
              <div className={'now__body'}>
                {intro.body(age).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <img className={'now__portrait'} src={portrait} alt={'Jasper van den Meiracker'} width={1100} height={1374}/>
          </div>
        </section>

        <section id={'work'} className={'band band--night'}>
          <div className={'work-head'}>
            <Shader
              className={'work-head__shader'}
              shader={'filament'}
              trackPointer={true}
              quality={{dpr: [1, 1.5]}}
              params={{
                speed: 0.5,
                scale: 1,
                intensity: 0.9,
                warp: 0.9,
                threads: 7,
                thickness: 0.85,
                falloff: 0.62,
                vignette: 0.3,
                colorA: '#20a4c8',
                colorB: '#e646b4',
                colorC: '#fff0f8',
              }}
              standIn={<div className={'stand-in stand-in--threads'}/>}
            />
            <div className={'wrap'}>
              <h2>Work</h2>
            </div>
          </div>
          <div className={'wrap'}>
            <ol className={'rows'}>
              {work.map((item, index) => (
                <li key={item.slug} className={'row'}>
                  <span className={'row__no'}>{String(index + 1).padStart(2, '0')}</span>
                  <div className={'row__main'}>
                    <h3>{item.name}</h3>
                    <p className={'row__role'}>{item.role}</p>
                    <p className={'row__text'}>{item.description}</p>
                    {item.links.length > 0 && (
                      <p className={'row__links'}>
                        {item.links.map((link) => (
                          <a key={link.href} href={link.href} target={'_blank'} rel={'noopener noreferrer'}>
                            {link.label}
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                  {item.image && (
                    <img className={'row__image'} src={item.image} alt={''} loading={'lazy'} decoding={'async'}/>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id={'path'} className={'band band--violet'}>
          <div className={'wrap'}>
            <h2>Path</h2>
            <ol className={'path'}>
              {path.map((item) => (
                <li key={`${item.org}-${item.period}`}>
                  <span className={'path__period'}>{item.period}</span>
                  <div>
                    <h3>{item.title}</h3>
                    {item.detail && <p>{item.detail}</p>}
                  </div>
                  <span className={'path__org'}>{item.org}</span>
                </li>
              ))}
            </ol>
            <p className={'path__before'}>{beforeSoftware}</p>
          </div>
        </section>
      </main>

      <footer id={'contact'} className={'contact'}>
        <Shader
          className={'contact__shader'}
          shader={'hyperspeed'}
          trackPointer={true}
          quality={{dpr: [1, 1.5]}}
          params={{
            speed: 0.9,
            warp: 1.2,
            travel: 1.3,
            traffic: 0.8,
            trails: 1.5,
            horizon: 0.9,
            colorA: '#e8457f',
            colorB: '#5cc8e6',
            colorC: '#6a3fc4',
          }}
          standIn={<div className={'stand-in stand-in--speed'}/>}
        />
        <div className={'wrap contact__inner'}>
          <h2>{contactLine}</h2>
          <a className={'button'} href={`mailto:${links.email}`}>{links.email}</a>
          <p className={'contact__links'}>
            <a href={links.linkedin} target={'_blank'} rel={'noopener noreferrer'}>LinkedIn</a>
            <a href={links.github} target={'_blank'} rel={'noopener noreferrer'}>GitHub</a>
            <a href={links.twoEscape} target={'_blank'} rel={'noopener noreferrer'}>2 Escape</a>
            <span>© {new Date().getFullYear()} Jasper van den Meiracker</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
