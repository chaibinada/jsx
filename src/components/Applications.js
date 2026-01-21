import React from "react";


export const appsData = [
  {
    id: 1,
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY42SZMaBKzAc9eysk1v0IpcjhnAcndhtzMQ&s",
    name: "ChatGPT",
    category: "Productivité",
    rating: 4.6
  },
  {
    id: 2,
    icon: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg",
    name: "WhatsApp Messenger",
    category: "Communication",
    rating: 4.4
  },
  {
    id: 3,
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTanIAdwbh4jr14IH-AZxTVAzONrRznv8aVfQ&s",
    name: "Nous Musulmans: Azan&Coran",
    category: "Style de vie",
    rating: 4.7
  },
 {
    id: 4,
    icon: "https://play-lh.googleusercontent.com/RLu7ci04sa_TNGqIqlCKAMv63aDQM9scWSk-ujmmsfxwBrht1_AEeuxdbgJiR9Ht8Jv5=w240-h480-rw",
    name: "Orange Max it-Tunisie",
    category: "Productivité",
    rating: 4.0
  },
  {
    id: 5,
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuH7c5cLpGehi0b4iQk90fXUzC9p7Ebla13w&s",
    name: "Instagram",
    category: "Réseaux Sociaux",
    rating: 4.3
  },
  {
    id: 6,
    icon: "https://play-lh.googleusercontent.com/YrehGh3yVu6AFDTXKsAx-cpFuWbzHQdwZxw2Ef0AeQHyo2ob_KogDqMusTv3XkMbp-I=w240-h480-rw",
    name: "Exscape",
    category: "Divertissement",
    rating: 4.3
  },
  {
    id: 7,
    icon: "https://cdn.aptoide.com/imgs/4/6/4/4647976c17c3b7518223d660f99d16c0_icon.jpg",
    name: "Yassir-Services à la demande",
    category: "Carte et Navigation",
    rating: 4.4
  },
  {
    id: 8,
    icon: "https://play-lh.googleusercontent.com/US0umGNKkd9riC6pi0TgcEDwvU3dzSVZLuwv1e8cBTC6wyWV8wU6Xsf3CNq8uWz-Qw",
    name: "TikTok Lite-Plus rapide",
    category: "Réseaux sociaux",
    rating: 4.3
  },
  {
    id: 9,
    icon: "https://play-lh.googleusercontent.com/T9WgkoSUXy7wa3_oMRWt-kxsLVtgwMKoX4IdHRU_mF33MKudjAIn1ls-J2XHHo06-rY",
    name: "Truecaller:Bloque les spams",
    category: "Communication",
    rating: 4.6
  }
];

function Applications() {
  return (
    <div className="app-list">
      {appsData.map(({ id, icon, name, category, rating }, index) => (
        <div key={id} className="app-item">
          <span className="app-index">{index + 1}</span> {/* Affiche l’index */}
          <img src={icon} alt={name} className="app-icon" />
          <div className="app-info">
            <h3 className="app-name">{name}</h3>
            <p className="app-category">{category}</p>
            <p className="app-rating">{rating} ★</p>
          </div>
        </div>
      ))}
    </div>
  );
}
export default Applications;
