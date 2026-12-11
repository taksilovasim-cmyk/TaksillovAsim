import { LogoMark, HeroArt, StoryArt, logos, icons } from "./Illustrations.jsx";

const nav = ["Home", "Features", "Community", "Blog", "Pricing"];
const cards = [
  { icon: icons.members, title: "Membership Organisations", offset: false },
  { icon: icons.national, title: "National Associations", offset: true },
  { icon: icons.clubs, title: "Clubs And Groups", offset: false },
];
const cardText =
  "Our membership management software provides full automation of membership renewals and payments";

export default function App() {
  return (
    <>
      <header className="header">
        <a className="brand" href="#top"><LogoMark /> Nexcent</a>
        <nav className="nav" aria-label="Main">
          {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}
          <a className="btn" href="#register">Register Now →</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" id="home">
          <div className="hero-text">
            <h1>Lessons and insights<br /><span>from 8 years</span></h1>
            <p>Where to grow your business as a photographer: site or social media?</p>
            <a className="btn" id="register" href="#register">Register</a>
          </div>
          <div className="hero-art"><HeroArt /></div>
        </section>

        <section className="clients" id="community">
          <h2>Our Clients</h2>
          <p className="sub">We have been working with some Fortune 500+ clients</p>
          <ul className="logos">
            {logos.map((l, i) => <li key={i}>{l}</li>)}
          </ul>
        </section>

        <section className="manage" id="features">
          <h2>Manage your entire community<br />in a single system</h2>
          <div className="cards">
            {cards.map((c) => (
              <article key={c.title} className={"card" + (c.offset ? " lift" : "")}>
                <span className="chip">{c.icon}</span>
                <h3>{c.title}</h3>
                <p>{cardText}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="story" id="blog">
          <div className="story-art"><StoryArt /></div>
          <div className="story-text">
            <h2>The unseen of spending three years at Pixelgrade</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique felis a facilisis.
            </p>
            <a className="btn" href="#pricing">Learn More</a>
          </div>
        </section>
      </main>
    </>
  );
}
