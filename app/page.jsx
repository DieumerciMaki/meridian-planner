import Dashboard from "./dashboard";
export default function Home() {
 return <>
  <a className="skip" href="#workspace">Skip to tool</a>
  <header className="shell masthead"><strong>Meridian</strong><span>Time zone planner</span></header>
  <main className="shell" id="workspace">
   <section className="intro"><h1>Time zone planner</h1><p>Set a UTC date and see when it falls in each city.</p></section>
   <Dashboard />
  </main>
  <footer className="shell"><span>Meridian</span><a href="https://github.com/eggert/tz/blob/2026a/zone1970.tab">IANA tzdb 2026a</a></footer>
 </>;
}
