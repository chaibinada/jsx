import React from "react";

// Liste des apps recommandées
const pourvousData = [
  {
    
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuH7c5cLpGehi0b4iQk90fXUzC9p7Ebla13w&s",
    name: "Instagram",
    rating: 4.6
  },
    {
    
    icon: "https://play-lh.googleusercontent.com/IwQZ9I3BnYQVEIqJE5tUfSzd-hDhAO_5ekKNirQVOyDNsDB_QUgY5wz0FHrsgXM-iSE=w240-h480-rw",
    name: "OSN+",
    rating: 4.6
  },
   
  {
    
    icon: "https://play-lh.googleusercontent.com/NxKqwBq8iCpn7WgNmgqm91PYDtaqjCSgJjVZ3wQb9rNvBXuJVC-FTm_AnHDykFDZOc0",
    name: "Notewise - Notes IA",
    rating: 3.2
  },
  {
    
    icon: "https://play-lh.googleusercontent.com/c678Vjj3oQ8UmrDCYzczS6JDcFor4XxHLnc2gAW9Wk_pbE3KEMw1WZk-rTPucPoV7Sg",
    name: "Turbo AI-Notetaker",
    rating: 4.6
  },
  {
    
    icon: "https://play-lh.googleusercontent.com/U202Yto9o6IT1ZA8bgigA5q4nIzvu0S9ztl2d0WQSj6Iw0hIw5W7SIAnH0U2-Kk3nao=w240-h480-rw",
    name: "Facebook Lite",
    rating: 4.3
  },
  {
    
    icon: "https://store-images.s-microsoft.com/image/apps.55245.13537716651231321.3067a421-6c2f-48a9-b77c-1e38e19146e6.10e2aa49-52ca-4e79-9a61-b6422978afb9",
    name: "Telegram",
    rating: 3.8
  }
];

// Composant React
function R() {
  return (
    <div className="app-pv">
      {pourvousData.map((app, index) => (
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

export default R;
