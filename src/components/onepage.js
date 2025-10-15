import Home from "./home";
import About from "./about";
import Store from "./store";
import Sales from "./sales";
import Contact from "./contactus";
import { useHashScroller } from "../lib/util";

export default function OnePage(props) {
  useHashScroller();
  return (
    <div className="onepage">
      <section id="home" className="section-block"><Home /></section>
      <section id="about" className="section-block"><About /></section>
      <section id="store" className="section-block"><Store {...props} /></section>
      <section id="sales" className="section-block"><Sales /></section>
      <section id="contact" className="section-block"><Contact /></section>
    </div>
  );
}
