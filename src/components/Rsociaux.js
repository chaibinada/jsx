import React from "react";

// Liste des apps recommandées
const rsData = [
  {
    
    icon: "https://images.icon-icons.com/3041/PNG/512/twitch_logo_icon_189242.png",
    name: "Twitch:streaming en live",
    rating: 4.3
  },
    {
    
    icon: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/threads-app-icon.png",
    name: "Threads",
    rating: 4.2
  },
   
  {
    
    icon: "https://play-lh.googleusercontent.com/ZIrCcsga5EiJpCqQtOzuVFSHY4yOiESvZrLFy-gC0OGHZ9fKM018odPj2Q0TPmrOpRvD=w240-h480-rw",
    name: "Instagram Lite",
    rating: 4.0
  },
  {
    
    icon: "https://thumbnail.imgbin.com/5/20/23/x-logo-modern-x-symbol-in-monochrome-design-Dn9hRXF0_t.jpg",
    name: "X",
    rating: 4.3
  },
  {
    
    icon: "https://play-lh.googleusercontent.com/US0umGNKkd9riC6pi0TgcEDwvU3dzSVZLuwv1e8cBTC6wyWV8wU6Xsf3CNq8uWz-Qw=w240-h480-rw",
    name: "Tiktok Lite",
    rating: 4.3
  },
  {
    
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuH7c5cLpGehi0b4iQk90fXUzC9p7Ebla13w&s",
    name: "Instagram",
    rating: 4.3
  }
];

// Composant React
function RS() {
  return (
    <div className="app-pv">
      {rsData.map((app, index) => (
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

export default RS;
