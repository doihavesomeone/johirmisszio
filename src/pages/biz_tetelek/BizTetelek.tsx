import React from "react"
import "./BizTetelek.css"

type BiztItem = {
  title: string
  teaser: string
}

type BiztPart = {
  roman: string
  title: string
  blurb: string
  items: BiztItem[]
}

export default function BizTetelek() {
  const parts: BiztPart[] = [
    {
      roman: "I.",
      title: "Elhívás és megtérés",
      blurb: "Gyermekkor, a bűnnel vívott harc, és az üdvösség napja.",
      items: [
        { title: "A kezdet / Üdvösségem napja", teaser: "1994-es afrikai útja felidézi, hogyan tért meg valójában." },
        { title: "Az első utazás Afrikába / Miért nem látogatsz el Gánába?", teaser: "Első kenyai útja egy baráti beszélgetéssel kezdődött." },
        { title: "Eljöttem, hogy megmutassam nektek, Isten él", teaser: "Arról ír, mit jelent misszionáriusnak lenni idegen földön." },
        { title: "Ifjú korom / Meg vagy váltva? / Harc a bűnnel", teaser: "1944-ben született, szegény családban, japán uralom alatt." },
        { title: "Valóban üdvösséget akarok kapni", teaser: "A bűnnel vívott, egyre súlyosbodó belső harcáról." },
      ],
    },
    {
      roman: "II.",
      title: "Békesség és felkészülés",
      blurb: "A misszionárius iskola évei és a társ-misszionáriusok.",
      items: [
        { title: "Béke / Uram, elfogadsz engem, haszontalan embert?", teaser: "Az üdvösség után kapott kegyelemről és elhívásról." },
        { title: "Növekedve békességben, távolabb a világtól / Misszionárius iskola", teaser: "Hogyan vált el fokozatosan a régi életétől az üdvösség után." },
        { title: "Távozó diákok / A misszionárius és családja velünk éheztek", teaser: "Egy beszélgetés arról, folytatja-e a misszionárius képzést." },
        { title: "Isten döntésre vezette a szívemet / Pénzmentes missziós út", teaser: "A misszionárius iskola egyszerű, fegyelmezett napjairól." },
        { title: "Marlon Baker misszionárius / Kays Glass misszionárius", teaser: "Két tanító misszionáriusról, akik rá nagy hatással voltak." },
        { title: "Melyik utat válasszam? / Az Ige, amely újjáéleszti a lelkemet", teaser: "A képzés alatt hallott külföldi tanítók előadásairól." },
        { title: "Lelki nehézségek / Kételkedés az üdvösségben", teaser: "A misszionárius iskola éveinek próbáiról és áldásairól." },
        { title: "Együttműködés más misszionáriusokkal", teaser: "Humoros történetek a misszionárius iskolai évekből." },
      ],
    },
    {
      roman: "III.",
      title: "Az első szolgálat Apgokban",
      blurb: "1963-tól: Apgok-dong, Apsil, és a helyiek között.",
      items: [
        { title: "Első misszió: Apgok-dong / Két krumpli", teaser: "Az első szolgálati helyéről, egy szegény hegyi faluból." },
        { title: "Tanúságtétel vásári napokon", teaser: "Hogyan tett bizonyságot a vásárnapokon az apgoki helybelieknek." },
        { title: "Egyedül Apsilban, Apgokdongban", teaser: "1963 nyarán indult először Apgokba, a képzés alatt." },
        { title: "Apsilban/Sohn testvérnő", teaser: "Egy soha el nem felejtett helyről, Apgok körzetében." },
        { title: "Egy nagyon különös könyv", teaser: "Visszatekintés az eltelt évek eseményeire, hálával Isten kegyelméért." },
        { title: "Kíméletlen bűnözők", teaser: "A Jangpaliban élő, nehezen kezelhető fiatalokról." },
        { title: "Miközben a hideg padlón térdeltem", teaser: "Az üdvösség előtti évekre, az olvasással töltött időre emlékezik." },
      ],
    },
    {
      roman: "IV.",
      title: "Próbák és győzelem",
      blurb: "Fenyegetések, nehézségek, és Isten gondviselése.",
      items: [
        { title: "Ha nem mész el, megölünk!", teaser: "Egy komoly fenyegetésről, amivel Jangpaliban szembesült." },
        { title: "Young-Mok Hwang testvér", teaser: "A Kuchang melletti jangpali gyülekezetről és egy testvérről." },
        { title: "Isten átöleli a szívemet", teaser: "Arról, hogy nem emberi eszközök, hanem Isten oldott meg mindent." },
        { title: "Isten az Ő akaratában tartja az életemet", teaser: "Dávid király történetén át az Isten akaratában való megmaradásról." },
        { title: "Azóta sem változtál meg?", teaser: "Egy taegui konferencián rátaláló, régről ismerős asszonyról." },
      ],
    },
    {
      roman: "V.",
      title: "Bevonulás és visszatekintés",
      blurb: "1965: búcsú Jangpalitól, és egy pillantás a kezdetekre.",
      items: [
        { title: "Ock-Soo, hogyan változtak jobbá a körülményeid?", teaser: "1965-ben, a hadseregbe vonulása előtti utolsó hónapokról." },
        { title: "Bevonulás", teaser: "1965. október 30-án bevonult a hadseregbe, búcsút véve Jangpalitól." },
        { title: "Korábban én is ilyen ember voltam", teaser: "1962-es megtérésére és az azt követő évek áldásaira tekint vissza." },
      ],
    },
  ]

  let runningIdx = 0

  return (
    <div className={"pad-1 textpagetemplate"}>
      <div className={"title"}>Egy misszionárius élettörténete</div>

      <p className={"bizt-intro"}>
        Park Ock Soo lelkész saját szavaival meséli el, hogyan jutott el a megtéréstől a dél-koreai
        Apgok-dongban és Jangpaliban végzett első szolgálatán át a mai napig – próbákkal, kétségekkel
        és Isten gondviselésével végig. 28 fejezetben, időrendben.
      </p>

      <a
        className={"bizt-start-btn"}
        href={`${process.env.PUBLIC_URL}/pdf/bizonysagtetelek/1.pdf`}
        rel={"noreferrer"}
        target={"_blank"}
      >
        Kezdd az elején →
      </a>

      <div className={"bt-parts"}>
        {parts.map((part) => (
          <div className={"bt-part"} key={part.roman}>
            <div className={"bt-part-title"}>{part.roman} rész · {part.title}</div>
            <div className={"bt-part-blurb"}>{part.blurb}</div>
            <div className={"bt-list"}>
              {part.items.map((item) => {
                runningIdx += 1
                const idx = runningIdx
                return (
                  <a
                    className={"bizt-box"}
                    href={`${process.env.PUBLIC_URL}/pdf/bizonysagtetelek/${idx}.pdf`}
                    rel={"noreferrer"}
                    target={"_blank"}
                    key={`bizt_box_${idx}`}
                  >
                    <div className={"bizt-idx"}>{idx}</div>
                    <div>
                      <div className={"bizt-box-title"}>{item.title}</div>
                      <div className={"bizt-box-teaser"}>{item.teaser}</div>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}
