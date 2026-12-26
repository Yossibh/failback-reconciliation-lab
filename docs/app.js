"use strict";
const el = id => document.getElementById(id);
const pick = el("pick");
lab.cases.forEach(c => pick.add(new Option(c.name)));
const steps = ["Before repair", "After repair", "Second replay"];
function render(step) {
  const c = lab.cases[pick.selectedIndex];
  const s = c.stages[step];
  el("note").textContent = c.note;
  el("repair").disabled = step !== 0;
  el("again").disabled = step !== 1;
  const verdict = ok => ok ? "Pass" : "Block";
  const early = c.early ? "<p>Earlier A08 / B05 check " + verdict(c.early.safe) +
    ". It said nothing about B06. Below, the cut includes B06.</p>" : "";
  el("status").innerHTML = `<h3>${steps[step]} · A08 / B06 inclusive</h3>${early}
    <div class="cards"><div>Count + max time<b>${verdict(s.baseline)}</b></div>
    <div>Raw copies equal<b>${verdict(s.equal)}</b></div>
    <div class="${s.safe?'good':'bad'}">Evidence gate<b>${s.safe?'Safe for cut':'Blocked'}</b></div></div>
    <p>${step ? c.writes[step-1]+" rows inserted this pass. " : ""}
    ${!s.evidence?"Incomplete manifest. Store differences cannot be classified reliably.":
      s.expired.length?"Replay unavailable for "+s.expired.join(", "):
      s.safe?"Both logical results match all 14 expected events.":
      "See the flagged IDs below. Only missing events with verified bodies can be filled."}</p>`;
  el("trace").innerHTML = Object.entries(s.stores).map(([name,r]) => {
    const initial = c.stages[0].stores[name];
    const lanes = Object.keys(s.cut).map(p => {
      const cells = lab.source.filter(row => row[0]===p).map(([, ,id,t]) => {
        const flag = !s.evidence?"unknown":r.missing.includes(id)?"missing":
          r.conflict.includes(id)?"conflict":r.wrong.includes(id)?"wrong":
          r.repeats.includes(id)?"twice":initial.missing.includes(id)?"filled":"ok";
        const color = ["ok","twice","filled"].includes(flag)?"good":"bad";
        return `<span class="${color}">${id}<br>${flag}<br>t=${t}</span>`;
      });
      return `<p>Partition ${p}</p><div class="line">${cells.join("")}</div>`;
    });
    return `<article><h3>${name.toUpperCase()}</h3>
      Raw ${initial.raw} → ${r.raw} · Logical ${initial.logical} → ${r.logical} · Max minute ${r.latest}
      ${s.evidence && r.extra.length?'<p class="bad">Unexpected ID at A03 · '+r.extra.join(", ")+'</p>':""}
      ${lanes.join("")}</article>`;
  }).join("") + "<p>t = event minute. Logical rows collapse identical repeats only. Replay is idempotent when repeating it leaves the result unchanged.</p>";
}
pick.onchange = el("reset").onclick = () => render(0);
el("repair").onclick = () => { render(1); el("again").focus(); };
el("again").onclick = () => { render(2); el("reset").focus(); };
el("hash").innerHTML = lab.source.map(([, ,id,t,v,h]) =>
  `<p>${id} · minute ${t} · ${v}<code>${h}</code></p>`).join("");
const f = lab.sweep;
el("stats").innerHTML = '<p>False approvals among '+f.unsafe+' unsafe snapshots</p><div class="cards">'+
  [["Count + time","baseline"],["Raw equality","equal"],["Evidence gate","safe"]].map(([label,k]) =>
    `<div>${label}<b>${f[k+"_false_safe"]} / ${f.unsafe}</b>Blocked ${f[k+"_false_block"]} of ${f.safe} safe</div>`).join("")+"</div>";
render(0);
