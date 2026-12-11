import './App.css'

// Change these to match your site
const site = {
  name: 'My site',
  headline: 'Something useful is being built here.',
  intro: 'A short line about what you make and who it is for.',
  email: 'hello@example.com',
}

const features = [
  { title: 'Fast', text: 'Served from Cloudflare’s network, close to your visitors.' },
  { title: 'Simple', text: 'Say what your product does in one plain sentence.' },
  { title: 'Reliable', text: 'Tell people why they can count on it.' },
]

export default function App() {
  return (
    <div className="page">
      <header>
        <strong>{site.name}</strong>
        <a href={`mailto:${site.email}`}>Contact</a>
      </header>

      <main>
        <h1>{site.headline}</h1>
        <p className="intro">{site.intro}</p>
        <a className="button" href={`mailto:${site.email}`}>Email us</a>

        <dl>
          {features.map((f) => (
            <div key={f.title}>
              <dt>{f.title}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
      </main>

      <footer>© {new Date().getFullYear()} {site.name}</footer>
    </div>
  )
}
