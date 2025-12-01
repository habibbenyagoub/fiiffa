import React from 'react'
import "./cardcreation.css"

const Cardcreation = ({player}) => {
  return (

    <div className="fifa-card">
      <div className="card-top">
        <div className="rating">{player.rating}</div>
        <div className="position">{player.position}</div>
      </div>

      <img className="player-photo" src={player.photo} alt={player.name} />
      <div className="card-logos">
        <img src={player.nation} alt="Nation" />
        <img src={player.club} alt="Club" />
      </div>

      <div className="player-name">{player.name}</div>


{/* ?? */}
      <div className="stats-grid">
        {Object.entries(player.stats).map(([stat, value]) => (
          <div key={stat}>
            <span className="stat-label">{stat}</span> {value}
          </div>
        ))}
      </div>
    </div>
  );
};


export default Cardcreation

Cardcreation.defualtplayer = {
    id: undefined,
    name: "unknown",
    rating: 52,
    position: "MM",
    nation: "",
    club: "realmadrid.png",
    photo: "",
    stats: { PAC: 50, SHO: 50, PAS: 50, DRI: 50, DEF: 50, PHY: 58 }


}