export default function Journey() {
  return (
    <section id="experience" className="journey" aria-label="Timeline">
      <article className="study study--degree page-width" aria-labelledby="degree-title">
        <div className="study__dateline">
          <p>KIET Group of Institutions, Ghaziabad</p>
          <p><time dateTime="2024">2024</time>–<time dateTime="2028">2028</time></p>
        </div>
        <h2 id="degree-title">B.Tech in CSE — AI</h2>
        <p className="study__statement">Specialising in Artificial Intelligence and Computer Science.</p>
        <div className="reading-column">
          <p>Architecting scalable intelligent systems, researching neural network optimisation, and mastering advanced algorithmic problem-solving.</p>
          <ul className="tool-list" aria-label="Areas of study"><li>Deep Learning</li><li>IoT</li><li>Algorithms</li></ul>
          <p className="support-copy">An education that is still running, and the groundwork underneath it.</p>
        </div>
      </article>
      <article className="study study--school page-width" aria-labelledby="school-title">
        <div className="grid-12">
          <div className="study__heading">
            <h2 id="school-title">Intermediate (XII)</h2>
            <p className="study__date"><time dateTime="2022">2022</time>–<time dateTime="2023">2023</time></p>
          </div>
          <div className="study__copy">
            <p className="large-copy">Sacred Hearts School, Bareilly.</p>
            <p>A rigorous analytical foundation in core sciences and advanced mathematics. Disciplined methodologies for complex problem decomposition and abstract thinking.</p>
            <ul className="tool-list" aria-label="Areas of study"><li>Physics</li><li>Mathematics</li><li>Computer Science</li><li>Analytical Logic</li></ul>
          </div>
        </div>
      </article>
    </section>
  )
}
