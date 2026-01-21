
export const buttonsData = [
   { label: "Mobile", icon: "https://icones.pro/wp-content/uploads/2021/04/icone-de-telephone-portable-gris.png" },
  { label: "Tablette", icon: "https://us.123rf.com/450wm/jenjawin/jenjawin1904/jenjawin190400256/120265527-ordinateur-tablette-gris-avec-vecteur-de-style-plat-%C3%A9cran-blanc-esp10.jpg?ver=6" },
  { label: "Télévision", icon: "https://icones.pro/wp-content/uploads/2021/05/symbole-tv-television-gris.png" },
  { label: "Chromebook", icon: "https://icones.pro/wp-content/uploads/2021/04/symbole-d-ordinateur-gris.png" },
  { label: "Montre", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJCrtOv-Q3L0BWrNxDpyrk0Lg8TKgbQuZu0g&s" },
  { label: "Voiture", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqenmUqdrAA3o_f_gLbcGM2nz1SUU9DFnRKw&s" },
  { label: "Casque XR", icon: "https://previews.123rf.com/images/creativepriyanka/creativepriyanka1909/creativepriyanka190900653/130481620-icon-for-vr-vr-glasses.jpg"}
]

  function Button({ label, icon, style }) {
  return (
    <button className="device-button" style={style}>
      <img src={icon} className="icon" alt={label} />
      {/* Appliquer la couleur du texte ici pour qu'elle fonctionne */}
      <span className="label" style={{ color: style?.color }}>{label}</span>
    </button>
  );
}

export default Button;
