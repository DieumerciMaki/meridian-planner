"use client";

import { useEffect, useState } from "react";
import { records } from "./records.mjs";

const city = (zone) => zone.split("/").at(-1).replaceAll("_", " ");
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const initialZones = ["America/New_York", "Europe/London", "Asia/Tokyo"];

function displayTime(date, zone) {
  try {
    return new Intl.DateTimeFormat("en", {
      timeZone: zone, weekday: "short", month: "short", day: "numeric",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "longOffset",
    }).format(date);
  } catch {
    return "Time zone unavailable on this device";
  }
}

export default function Dashboard() {
  const [instant, setInstant] = useState("");
  const [term, setTerm] = useState("");
  const [zones, setZones] = useState(initialZones);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const hour = 60 * 60 * 1000;
    const params = new URLSearchParams(window.location.search);
    const sharedTime = params.get("utc");
    const sharedZones = [...new Set(params.getAll("zone"))].filter(zone => records.some(([id]) => id === zone)).slice(0, 10);
    const earliestHour = new Date(Math.ceil(Date.now() / hour) * hour).toISOString().slice(0, 16);
    setInstant(sharedTime && /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(sharedTime) &&
      Number.isFinite(new Date(sharedTime + "Z").getTime()) ? sharedTime : earliestHour);
    if (sharedZones.length) setZones(sharedZones);
  }, []);
  const date = instant ? new Date(instant + "Z") : null;
  const valid = date && Number.isFinite(date.getTime());
  const times = valid ? zones.map(zone => [zone, displayTime(date, zone)]) : [];
  const match = term.trim().toLowerCase();
  const filtered = records.filter(([id, countries, note]) =>
    [id, city(id), note, ...countries.split(",").filter(Boolean).map(code => regionNames.of(code))]
      .some(value => value.toLowerCase().includes(match)),
  );
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(times.map(([zone, time]) => city(zone) + " — " + time + " (" + zone + ")").join("\n"));
      setNotice("Meeting times copied.");
    } catch { setNotice("Select and copy the times from the table."); }
  };
  async function share() {
    const url = new URL(window.location.href);
    url.search = new URLSearchParams([["utc", instant], ...zones.map(zone => ["zone", zone])]).toString();
    try {
      await navigator.clipboard.writeText(url.href);
      setNotice("Meeting link copied.");
    } catch {
      window.history.replaceState(null, "", url.href);
      setNotice("Copy the meeting link from your address bar.");
    }
  }

  return <div className="workbench">
    <section className="panel" aria-labelledby="meeting">
      <h2 id="meeting">Meeting time</h2>
      <div className="toolbar" style={{ marginTop: 16 }}>
        <label className="grow">Date and time in UTC<input type="datetime-local" value={instant} onChange={e => {setInstant(e.target.value); setNotice("");}} /></label>
        <button className="primary" onClick={copy} disabled={!times.length}>Copy local times</button>
        <button onClick={share} disabled={!times.length}>Copy meeting link</button>
      </div>
      <div className="table"><table><thead><tr><th scope="col">Time zone</th><th scope="col">Local date and time</th><th scope="col">Action</th></tr></thead><tbody>
        {zones.map((zone, i) => <tr key={zone}><th scope="row">{city(zone)}<br/><small className="muted mono">{zone}</small></th>
          <td className="mono">{times[i]?.[1] || "Set a UTC time"}</td>
          <td><button className="remove-zone" aria-label={"Remove " + city(zone)} onClick={() => {setZones(zones.filter(value => value !== zone));setNotice("");}}>Remove</button></td>
        </tr>)}
      </tbody></table></div>
      <p className="result" role="status">{notice || (zones.length ? "Offsets use the rules in your browser for the selected date." : "Add a time zone below.")}</p>
    </section>
    <section className="panel" aria-labelledby="places">
      <h2 id="places">Add a place</h2>
      <div className="toolbar" style={{ marginTop: 16 }}><label className="grow">City, country or zone identifier<input type="search" value={term} onChange={e => setTerm(e.target.value)} /></label></div>
      <p className="result">{filtered.length} matches{filtered.length > 16 ? " · Showing the first 16" : ""}</p>
      <div className="grid">
        {filtered.slice(0,16).map(([zone,countries]) => <button className="card" key={zone} disabled={zones.includes(zone) || zones.length >= 10}
          onClick={() => {setZones([...zones,zone]);setNotice("");}}>
          <strong>{city(zone)}</strong><small>{zone} {countries ? " · "+countries : ""}</small>
        </button>)}
      </div>
      {zones.length >= 10 && <p className="result">Remove a zone to add another.</p>}
    </section>
  </div>;
}
