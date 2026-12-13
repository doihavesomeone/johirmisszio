import React from "react";
import TextPageTemplate from "../TextPageTemplate";
import kikvagyunkimg from "./GoodNewsMission.jpg"

export default function KikVagyunk() {
  return (
    <TextPageTemplate
      title={"Bemutatkozó"}
      paragraphs={[
        "Gyülekezetünk 1996-ban kezdte történetét, amikor Lee Daedoo lelkész családjával Budapestre érkezett, hogy gyülekezetet plántáljon. Akkor még nem beszélt sem magyarul, sem angolul, és nem várta senki, hogy eligazítsa – mégis szilárd hittel jött, abban bízva, hogy Isten már mindent előkészített az útjára.",
        "És valóban így is történt: az Úr olyan embereket állított mellé, akik segítettek neki szállást találni, majd nyelvtanárt is küldött, hogy fokozatosan megismerje az országot és az itt élő embereket – akik közül akkoriban sokan még nem ismerték az Evangéliumot.",
        "Így indult el a kis gyülekezet egy budapesti lakásban, a VI. kerületben. Az Úr vezetése később a XVI. kerületbe, majd a mai zuglói otthonunkba vitte tovább a közösséget, ahol lelkipásztorunk a mai napig szolgál.",
        "Lee lelkész – bár nem tökéletes kiejtéssel, de – magyarul hirdeti az Igét: Isten kegyelméből az elmúlt 30 év alatt annyira megtanulta a nyelvet, hogy folyékonyan tud beszélni és prédikálni magyarul.",
        "Gyülekezetünk tagjainak többsége magyar, de közösségünk egyre nemzetközibb: járnak hozzánk ukrán, mexikói, kambodzsai és koreai testvérek is.",
        "Családias gyülekezetünket két dolog jellemzi: az igehirdetés, amely a testvéreket a hitben való növekedésre ösztönzi, és az Evangélium hirdetése minél több ember felé Magyarországon.",
        "Ha olyan gyülekezetet keresel, ahol lelki otthonra és testvéri szeretetre találhatsz, nálunk megtalálod a helyed. Szeretettel várunk!"
      ]}
      id={"kikvagyunk"}
      img={
        (<img src={kikvagyunkimg} alt={"Kik vagyunk"} />)
      }
      imgAlign={"right"}
      imgWidth={14}
    />
  )
}