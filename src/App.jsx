import Header from "./components/header"
import Hero from "./components/Hero"
import Projects from "./components/projects"

function App() {

  return (
    <>
    <Header/>
    <main>
      <Hero/>
      <section className="py-5 bg-light">
          <Projects />
        </section>
    </main>
    </>
  )
}

export default App
