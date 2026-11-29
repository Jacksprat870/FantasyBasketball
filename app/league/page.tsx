"use client";

import { useMemo, useState } from "react";

type Player = {
  id: number;
  name: string;
  position: string;
  pts: number;
  reb: number;
  ast: number;
  projected: number;
};

const players: Player[] = [
  { id: 1, name: "Jason Quigley", position: "G", pts: 100, reb: 10, ast: 10, projected: 135 },
  { id: 2, name: "Nikola Jokic", position: "C", pts: 28, reb: 13, ast: 11, projected: 52.4 },
  { id: 3, name: "Shai Gilgeous-Alexander", position: "G", pts: 31, reb: 5, ast: 6, projected: 48.1 },
  { id: 4, name: "Anthony Edwards", position: "G", pts: 27, reb: 6, ast: 5, projected: 43.8 },
  { id: 5, name: "Victor Wembanyama", position: "F-C", pts: 25, reb: 11, ast: 4, projected: 51.2 },
  { id: 6, name: "Jayson Tatum", position: "F", pts: 26, reb: 8, ast: 6, projected: 46.7 },
  { id: 7, name: "Stephen Curry", position: "G", pts: 29, reb: 4, ast: 7, projected: 44.9 },
];

function BasketballIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.7 8.2c4.2 1.1 8.1 4.2 10.5 12.4M20.3 8.2c-4.2 1.1-8.1 4.2-10.5 12.4M5.8 4.6c2.2 3.4 6.2 5.6 12.4 5.8M6.2 19.6c2.1-3.6 6.3-5.9 11.9-6.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function LeaguePage() {
  const [week, setWeek] = useState(1);
  const [search, setSearch] = useState("");
  const [lineup, setLineup] = useState<(Player | null)[]>(Array(5).fill(null));
  const [subs, setSubs] = useState<(Player | null)[]>([null, null]);

  const filtered = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return players;
    return players.filter((p) => `${p.name} ${p.position}`.toLowerCase().includes(value));
  }, [search]);

  const addPlayer = (player: Player) => {
    const startingIndex = lineup.findIndex((item) => item === null);
    if (startingIndex >= 0) {
      setLineup((current) => current.map((item, i) => (i === startingIndex ? player : item)));
      return;
    }
    const subIndex = subs.findIndex((item) => item === null);
    if (subIndex >= 0) setSubs((current) => current.map((item, i) => (i === subIndex ? player : item)));
  };

  const totalProjected = [...lineup, ...subs].reduce((sum, player) => sum + (player?.projected ?? 0), 0);

  return (
    <main>
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><BasketballIcon /></div>
          <div>
            <div className="league-name">O-SPORTS LEAGUE</div>
            <div className="team-name">FANTASY HOOPS</div>
          </div>
        </div>
        <div className="header-actions">
          <button className="icon-button" aria-label="League information">i</button>
          <button className="refresh"><span>↻</span> Refresh Stats</button>
        </div>
      </header>

      <div className="subbar">
        <div className="sheet-status"><span className="sheet-icon">▦</span> Google Sheet · updated 12:13 AM</div>
      </div>

      <nav className="week-nav" aria-label="Weeks">
        {[1, 2].map((number) => (
          <button key={number} onClick={() => setWeek(number)} className={week === number ? "active-week" : ""}>WK {number}</button>
        ))}
        <button className="season-button">SEASON</button>
      </nav>

      <section className="dashboard">
        <div className="scorecard">
          <div className="score-labels"><span>YOUR TEAM</span><span>SEASON</span></div>
          <div className="score-main">
            <strong>{totalProjected ? totalProjected.toFixed(1) : "0.0"}</strong>
            <span>FPTS</span>
          </div>
          <div className="projection">Projected <b>{totalProjected ? totalProjected.toFixed(1) : "0.0"}</b>/wk · 0/5 starters · 0/2 subs</div>
          <div className="stats-grid">
            <div><span className="stat-label red">PTS <b>0×1</b></span><strong>0</strong></div>
            <div><span className="stat-label green">REB <b>0×1.5</b></span><strong>0</strong></div>
            <div><span className="stat-label cyan">AST <b>0×2</b></span><strong>0</strong></div>
          </div>
        </div>

        <section className="roster-section">
          <h2>STARTING FIVE</h2>
          <div className="slot-list">
            {lineup.map((player, index) => (
              <div className="slot" key={index}>
                <span className="slot-number">{index + 1}</span>
                {player ? <><b>{player.name}</b><span>{player.position} · {player.projected} FPTS</span></> : <span>Empty slot · add a player below</span>}
              </div>
            ))}
          </div>
          <p className="drag-tip">⋮⋮&nbsp;&nbsp; Drag a name onto another player to swap spots.</p>

          <h2>SUBS</h2>
          <p className="sub-copy">A sub only scores if one of your starters gets 0 that week. Sub 1 covers first.</p>
          <div className="slot-list">
            {subs.map((player, index) => (
              <div className="slot" key={index}>
                <span className="slot-number">S{index + 1}</span>
                {player ? <><b>{player.name}</b><span>{player.position} · {player.projected} FPTS</span></> : <span>Empty sub spot</span>}
              </div>
            ))}
          </div>

          <h2 className="pool-heading">PLAYER POOL <span>{players.length} spots open</span></h2>
          <label className="search-box">
            <span>⌕</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search players or teams" />
          </label>
          <div className="player-list">
            {filtered.map((player) => (
              <article className="player-row" key={player.id}>
                <div className="player-position">{player.position}</div>
                <div className="player-name"><b>{player.name}</b><span> · {player.position}</span></div>
                <div className="player-stats"><span className="red">{player.pts}</span> PTS &nbsp; <span className="green">{player.reb}</span> REB &nbsp; <span className="cyan">{player.ast}</span> AST</div>
                <strong className="projected">{player.projected.toFixed(1)}</strong>
                <button onClick={() => addPlayer(player)} aria-label={`Add ${player.name}`}>+</button>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
