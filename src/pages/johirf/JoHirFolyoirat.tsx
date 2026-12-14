import React, {useState} from "react";
import "./JoHirFolyoirat.css"

export default function JoHirFolyoirat() {
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number>(0)

  const options: Option[] = [
    {title: "Ock Soo Park", color: "#c0392b", bgColor: "#fef0f0", element: OSPPredikaciok()},
    {title: "Zöld legelő", pastor: "Kim Young Sam", color: "#1e8f5f", bgColor: "#dff0e9", element: ZLPredikaciok()},
    {title: "Az elveszett lelkekért", pastor: "Kim Hung Soon", color: "#0359b0", bgColor: "#e0f3ff", element: ELPredikaciok()}
  ]

  return (
    <div className={"pad-1"}>
      <div className={"title"}>Jó Hír folyóirat</div>
      <div className={"options mb-1p4"}>
        {options.map((option, optionIdx) => {
          const isActive = selectedOptionIdx === optionIdx
          return (
            <div
              className={`option${isActive ? " active-option" : ""}`}
              onClick={() => setSelectedOptionIdx(optionIdx)}
              key={`fi_option_${optionIdx}`}
              style={isActive ? {backgroundColor: option.bgColor, borderBottomColor: option.color} : undefined}
            >
              <b style={isActive ? {color: option.color} : undefined}>{option.title}</b>

              {option.pastor && (<><br/>{option.pastor}</>)}
              <br/>lelkész prédikációi
            </div>
          )
        })}
      </div>

      {options[selectedOptionIdx].element}
    </div>
  )
}

const OSPPredikaciok = () => (
  <PreachingList
    url={"ocksoopark/osp"}
    bgColor={"#fef0f0"}
    preachings={[
      "Az állapot, amikor lehetetlen hittel élni",
      "Én is szamaritánus asszony szeretnék lenni",
      "Nincs olyan ember, akinek kezdettől fogva lett volna hite",
      "Jézus, aki helyettünk szeretné élni az életünket",
      "Dávid, akit nem lehetett elszakítani Istentől"
    ]}
  />
);

const ZLPredikaciok = () => (
  <PreachingList
    url={"zoldlegelo/zl"}
    bgColor={"#dff0e9"}
    preachings={[
      "A test gondolata és akarata, illetve az élet Igéje",
      "Ábrahám igazi utódai",
      "Aki az Úrtól erőt kap",
      "Érintés",
      "A feltétel, mely által hit alakul ki az ember szívében"
    ]}
  />
);

const ELPredikaciok = () => (
  <PreachingList
    url={"azelveszettlelkekert/el"}
    bgColor={"#e0f3ff"}
    preachings={[
      "Istennel élve az életünket",
      "Isten, aki ígér és beteljesít",
      "A szív az a hely, ahol megkaphatjuk Isten adományait",
      "Távol az Úrtól",
      "Visszatérés Istenhez"
    ]}
  />
);

function PreachingList(props: {preachings: string[], url: string, bgColor: string}) {
  return (
    <div className={"fi-list"}>
      {props.preachings.map((prTitle, prIdx) => {
        return (
          <a
            key={`preaching_${prIdx}`}
            className={"preaching"}
            href={`${process.env.PUBLIC_URL}/pdf/predikaciok/${props.url}${prIdx + 1}.pdf`}
            rel={"noreferrer"}
            target={"_blank"}
            style={{backgroundColor: props.bgColor}}
          >
            <div className={"preaching-idx"}>{prIdx + 1}.</div>
            <div className={"preaching-title"}>{prTitle}</div>
          </a>
        )
      })}
    </div>
  )
}

interface Option {
  title: string,
  pastor?: string,
  color: string,
  bgColor: string,
  element: JSX.Element
}
