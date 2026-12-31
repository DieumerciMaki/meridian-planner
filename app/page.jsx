import Dashboard from "./dashboard";
export default function Home() {
 return <>
  <a className="skip" href="#workspace">Skip to tool</a>
  <header className="shell masthead"><strong>Meridian</strong><span>Time zone planner</span></header>
  <main className="shell" id="workspace">
   <section className="intro"><h1>Find a time that works.</h1><p>Compare one meeting across time zones. Pick a UTC date and time, add the places you need, and copy the local times for your team.</p></section>
   <Dashboard />
  </main>
  <footer className="shell"><span>Meridian</span><a href="https://github.com/eggert/tz/blob/2026a/zone1970.tab">IANA tzdb 2026a ↗</a></footer>
 </>;
}
