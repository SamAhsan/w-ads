import { useState } from "react";

const THREADS = [
  { id: 1, name: "AyÅŸe", phone: "+90 532 393 8064", last: "Thanks!", label: "interested" },
  { id: 2, name: "Mehmet", phone: "+90 555 369 74424", last: "No, thanks", label: "not_interested" },
  { id: 3, name: "Zeynep", phone: "+90 545 524 4699", last: "When is delivery?", label: "follow_up" },
];

const MESSAGES = {
  1: [
    { dir: "in", text: "Merhaba, kampanya nedir?" },
    { dir: "out", text: "Merhaba! Yeni %20 indirimimiz var." },
    { dir: "in", text: "Thanks!" },
  ],
  2: [
    { dir: "out", text: "Size uygun bir teklifimiz var." },
    { dir: "in", text: "No, thanks" },
  ],
  3: [
    { dir: "in", text: "When is delivery?" },
    { dir: "out", text: "YarÄ±n Ã¶ÄŸleden sonra." },
  ],
};

export default function Inbox() {
  const [active, setActive] = useState(1);
  return (
    <>
      <h2 className="dash__title">Inbox</h2>

      <div className="inbox">
        <aside className="inbox__list">
          <input className="input input--dense" placeholder="Searchâ€¦" />
          <div className="inbox__threads">
            {THREADS.map(t=>(
              <button key={t.id} className={`thread ${t.id===active?"is-active":""}`} onClick={()=>setActive(t.id)}>
                <div className="avatar">{t.name[0]}</div>
                <div className="meta">
                  <div className="name">{t.name} <span className="muted">{t.phone}</span></div>
                  <div className="last">{t.last}</div>
                </div>
                <span className={`tag ${t.label}`}>{t.label}</span>
              </button>
            ))}
          </div>
        </aside>

        <section className="inbox__chat">
          <div className="chat__messages">
            {MESSAGES[active].map((m,i)=>(
              <div key={i} className={`bubble ${m.dir==="out"?"out":"in"}`}>{m.text}</div>
            ))}
          </div>
          <div className="chat__composer">
            <input className="input" placeholder="Type a messageâ€¦ (UI only)" />
            <button className="btn btn--primary" disabled>Send</button>
          </div>
        </section>
      </div>
    </>
  );
}

