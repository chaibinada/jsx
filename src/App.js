import "./App.css";
import Navbarr from "./components/Navbarr";
import Button, { buttonsData } from "./components/Button";
import { buttonsDataa } from "./components/Mc";
import Applications from "./components/Applications";
import R from "./components/Pourvous.js"
import RS from "./components/Rsociaux.js";
import Ov from "./components/Ocvous.js";
import Footerr from "./components/Footerr.js";

function App() {
  return (
    <div>
      <Navbarr />
      <div className="buttons-container">
        {buttonsData.map(({ label, icon }, index) => (
          <Button
            key={index}
            label={label}
            icon={icon}
            style={
              index === 0
                ? { backgroundColor: "#e7e7e7", color: "#056449" } : {}
            }
          />
        ))}
      </div>

      {/* Images */}
      <div className="tsawer">
        <img
          src="https://storage.googleapis.com/gweb-uniblog-publish-prod/images/best_of_2025-fcc-dd-keyword_blog_post_banner-.width-1300.png"
        />
        <img
          src="https://i.ytimg.com/vi/Z68coQCh2KE/maxresdefault.jpg"
        />
      </div>

      {/* Meilleurs Classement */}
      <h3 style={{fontFamily:'math', color:'#494948', paddingLeft: "60px", paddingTop: "15px" }}>
        Meilleurs Classement
      </h3>

      <div className="buttons-container">
        {buttonsDataa.map(({ label }, index) => (
          <Button
            key={index}
            label={label}
            style={
              index === 0
                ? { backgroundColor: "#e7e7e7", color: "#056449" }
                : {}
            }
          />
        ))}
      </div>

      {/* Liste des Applications */}
      <h3 style={{ fontFamily:'math', color:'#494948' ,paddingLeft: "60px", paddingTop: "15px" }}>
        Liste des Applications
      </h3>
      <Applications />

      {/* Recommandé pour vous */}
      <h3 style={{ fontFamily:'math', color:'#494948',paddingLeft: "60px", paddingTop: "15px" }}>
        Recommandé pour vous
      </h3>
      <R />
  {/* {reseux sociaux} */}

 <h3 style={{fontFamily:'math', color:'#494948', paddingLeft: "60px", paddingTop: "15px" }}>
        Réseaux sociaux
      </h3>
        <RS />

        <h3 style={{fontFamily:'math', color:'#494948',paddingLeft: "60px", paddingTop: "15px" }}>
        Divertissement
      </h3>
        <Ov/>

        <Footerr/>

    </div>
  );
}

export default App;
