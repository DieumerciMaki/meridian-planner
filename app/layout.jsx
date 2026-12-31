import "./style.css";
export const metadata = {
 title: "Meridian · Time zone planner",
 description: "Compare one meeting across time zones. Pick a UTC date and time, add the places you need, and copy the local times for your team.",
 alternates: { canonical: "https://dieumercimaki.github.io/meridian-planner/" },
};
export const viewport = { themeColor: "#15191d" };
export default function Layout({ children }) {
 return <html lang="en"><body>{children}</body></html>;
}
