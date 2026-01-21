export const buttonsDataa= [
  { label: "Top des application gratuites" },
  { label: "Les plus rentables"},
  { label: "Top des applications payantes"}]

  function Buton({ label, style }) {
  return (
    <button className="device-buton" style={style}>
      <p alt={label} />
      {/* Appliquer la couleur du texte ici pour qu'elle fonctionne */}
      <span className="label" style={{ color: style?.color }}>{label}</span>
    </button>
  );
}

export default Buton;