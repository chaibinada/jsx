import React from "react";

// Liste des apps recommandées
const ovData = [
  {
    
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Netflix_icon.svg/500px-Netflix_icon.svg.png?20220806170125",
    name: "Netflix",
    rating: 3.4
  },
    {
    
    icon: "https://play-lh.googleusercontent.com/-Bac1Iy76MPn8MQJCVrrIdJjo4cJJsvWJNGLoTGN6-fEfaVeKhzXYKN94umQvI7vdwE=w240-h480-rw",
    name: "Viu:Dramas,TV Shows & Movies",
    rating: 4.2
  },
   
  {
    
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Crunchyroll_logo_.webp/350px-Crunchyroll_logo_.webp.png",
    name: "Crunchyroll: Streaming Anime",
    rating: 4.1
  },
  {
    
    icon: "https://play-lh.googleusercontent.com/frQMtYgww8xA62_WICwpnw_rWOIhSrFfzNWqQU9A35Cxxsudbu33FLYQjdmUPURky_w",
    name: "Noor Play",
    rating: 3.9
  },
  {
    
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Amazon_Prime_Video_logo_%282024%29.svg/960px-Amazon_Prime_Video_logo_%282024%29.svg.png",
    name: "Prime Video",
    rating: 3.9
  },
  {
    
    icon: "https://play-lh.googleusercontent.com/_9jaLm530aTjOEWgwWaaTK4-2bfruP2bRudKP_0ru961ihYjeFlAVjtRP5M4_vYNb1c=w600-h300-pc0xffffff-pd",
    name: "WATCH IT",
    rating: 3.2
  }
];

// Composant React
function Ov() {
  return (
    <div className="app-pv">
      {ovData.map((app, index) => (
        <div  className="app-item">
          

          <img src={app.icon} alt={app.name} className="pv-icon" />

          <div className="pv-info">
            <p className="pv-name">{app.name}</p>
            <p className="pv-rating">{app.rating} ★</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Ov;
