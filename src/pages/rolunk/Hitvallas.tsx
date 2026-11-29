import React from "react";
import TextPageTemplate from "../TextPageTemplate";
import hitvallasimg from "./Evangelium.jpg"

export default function Hitvallas() {
  return (
    <TextPageTemplate
      title={"Hitvallás"}
      paragraphs={[
        "Ezekben a pontokban foglaljuk össze hitünk alapjait, melyekben a „Jó Hír Misszió” gyökerezik.",
        "1. A Szentírás",
        "Hisszük, hogy a teljes Biblia Isten Szentlélek által ihletett, tévedhetetlen szava, amely egyedüli és végső mértéke mindannak, amit hiszünk és hogyan élünk.",
        "2. A Szentháromság",
        "Hisszük, hogy egy örök Isten van, aki három személyben létezik: Atya, Fiú és Szentlélek – egylényegűek, de szerepükben különbözőek.",
        "3. Jézus Krisztus",
        "A Biblia főszereplője Jézus Krisztus. Az Ószövetség bizonyságot tesz Jézus Krisztusról, aki a jövőben el fog jönni, az Újszövetség pedig bizonyságot tesz arról, hogy eljött, hogy eltörölje bűneinket. Máté Evangéliumában az 1:21 megmagyarázza Jézus nevének jelentését: „Mert ő szabadítja meg az ő népét annak bűneiből.” Jézus kifejezetten azzal a céllal jött a földre, hogy megszabadítson bennünket a bűntől, amely a pusztulásba vezetett volna bennünket.",
        "4. Az üdvösség, avagy a bűnbocsánat",
        "Akkor beszélhetünk üdvözítésről, ha valaki olyan helyzetbe kerül, amelyből önmagát a saját ereje által nem képes kiszabadítani, így a szabadulást csak megmentője keze által nyerheti el. „És nincsen senkiben másban idvesség: mert nem is adatott emberek között az ég alatt más név, mely által kellene nékünk megtartatnunk.” (Ap. Csel. 4:12) Mivel az üdvösség kizárólag csak az üdvözítőtől függ, ezért az teljes egészében kegyelemből van, saját cselekedeteink nélkül.",
        "5. A bűn",
        "A Biblia elmagyarázza nekünk, hogy nem azért lettünk bűnösök, mert kicsi gyermekkorunk óta vétkezünk, hanem azért, mert Ádámtól, az első embertől származunk. „Miképpen egy ember által jött be a világra a bűn és a bűn által a halál, és akképpen a halál minden emberre elhatott, mivelhogy mindenek vétkeztek.” (Róm. 5:12) Ádám engedetlensége az egész emberiség bűnévé vált, és ránk is éppen úgy vonatkozik. „Mert amiképpen Ádámban mindnyájan meghalnak…” (1Kor. 15:22)",
        "6. Bűnbánat",
        "A bűnbánat nem azt jelenti csupán, hogy kijavítjuk azt, amit rosszul tettünk, hanem valódi szívbéli változást. A Zsidókhoz írt levélben ezt a „metanoia” szóval jelölték. Amikor felismerjük, hogy saját igyekezetünk és munkálkodásunk haszontalan, akkor fordulunk Isten feltétel nélküli irgalmassága és kegyelme felé.",
        "7. A törvény",
        "Isten azért adta a törvényt, hogy általa felismerjük gyengeségeinket. Pál a Rómaiaknak írt levélben (3:20, 3:28) kimondja, hogy nem válhatunk igazakká a törvény és a tízparancsolat megtartása által. A törvény tükörként áll előttünk, hogy megmutassa igazi mivoltunkat, és ezáltal vezessen el Jézushoz.",
        "8. A Szentlélek szolgálata",
        "Hisszük, hogy a Szentlélek az újjászületés pillanatában lakozást vesz a hívőben, bizonyságot tesz Krisztusról, elvezet minket minden igazságra, és kiformálja bennünk Krisztus jellemét.",
        "9. A keresztség",
        "Hisszük, hogy a vízkeresztség a hívő ember nyilvános hitvallása és engedelmessége Krisztus parancsának, amely kifejezi, hogy Krisztussal együtt meghalt régi életének, és vele együtt új életre támadt fel.",
        "10. A gyülekezet",
        "Hisszük, hogy a gyülekezet a Krisztusban hívők közössége, akik az Evangélium hirdetésére és egymás szeretetére hívattak el, Krisztus testének egységében.",
        "11. Krisztus visszajövetele",
        "Hisszük, hogy Jézus Krisztus dicsőségben és hatalommal vissza fog térni, hogy ítéljen élőket és holtakat; a benne hívők örök életre, az Őt elutasítók örök elválasztottságra támadnak fel.",
        "12. Az Evangélium",
        "„Mert az Istennek igazsága jelentetik ki abban hitből hitbe…” (Róm. 1:17) Miután Luther Márton elnyerte Isten igazságát ezen ige által, elindította a hit megújításának, a reformációnak folyamatát. „Az Isten pedig a mi hozzánk való szerelmét abban mutatta meg, hogy mikor még bűnösök voltunk, Krisztus érettünk meghalt. Minekutána azért most megigazultunk az ő vére által…” (Róm. 5:8-9) Ez a kegyelem Evangéliuma, amit Pál apostol hirdetett, és amit mi is hirdetünk."
      ]}
      id={"hitvallas"}
      img={
        (<img src={hitvallasimg} alt={"Golgota"}/>)
      }
      imgAlign={"right"}
      imgWidth={15}
    />
  )
}