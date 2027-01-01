import React from "react";
import {Link} from "react-router-dom";
import "./Kapcsolat.css"
import {rightSideLinksImages as rsli} from "../../assets"

function Divider() {
  return (
    <div className={"divider"}/>
  )
}

export function PaxTvBox() {
  return (
    <div className={"vaspred-title"}>
      <b>Pax TV - Gospel Cafe</b><br />
      <iframe
        width="100%"
        src="https://www.youtube.com/embed/VguWn9Bz58U?controls=0"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{
          paddingTop: ".5rem"
        }}
      />
      <div className={"pax-tv-schedule"}>
        Hétfő <b>20:00</b> · Szerda <b>16:30</b>
      </div>
    </div>
  );
}

export function SolaRadioBox() {
  return (
    <a className={"rightside-links"} href={"https://solaradio.hu/"} target={"_blank"} rel={"noreferrer"}>
      <img src={rsli.solaradio} alt={"Sola Rádió"} title={"Sola Rádió"}/>
      <div>
        <div>
          <b>Jó Hír</b> a Sola Rádión
        </div>
        <Divider />
        <div>
          Csütörtök <b>16:05</b>
        </div>
        <div>
          Vasárnap <b>13:05</b>
        </div>
      </div>
    </a>
  );
}

const MAP_EMBED_SRC = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2693.9143952073914!2d19.11080431594233!3d47.53052960122251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741db7404e25a97%3A0x24479a2baf4d744b!2sBudapesti%20Evang%C3%A9liumi%20Baptista%20Gy%C3%BClekezet!5e0!3m2!1shu!2shu!4v1628354430589!5m2!1shu!2shu"

export function ContactInfo({compact = false}: { compact?: boolean }) {
  if (!compact) {
    return (
      <>
        <div className={"contactbox"}>Cím: <b>1147 Budapest, Ilosvai Selymes utca 110.</b></div>
        <div className={"contactbox"}>Telefonszám: <b>+36 30 407 7034</b></div>
        <div className={"contactbox"}>E-mail cím: <b>ddlee@goodnews.or.kr</b></div>

        <div className={"contactbox"}>
          <iframe
            src={MAP_EMBED_SRC}
            width="100%"
            height={600}
            style={{"border": 0}}
            allowFullScreen={false}
            loading="lazy"
            title="1147 Budapest, Ilosvai Selymes utca 110."
          />
        </div>
      </>
    )
  }

  return (
    <div className={"home-box contact-compact"}>
      <div className={"home-box-title"}>Elérhetőség</div>
      <div className={"contact-compact-lines"}>
        <div>Cím: <b>1147 Budapest, Ilosvai Selymes utca 110.</b></div>
        <div>Telefonszám: <b>+36 30 407 7034</b></div>
        <div>E-mail cím: <b>ddlee@goodnews.or.kr</b></div>
      </div>
      <iframe
        src={MAP_EMBED_SRC}
        width="100%"
        style={{"border": 0}}
        allowFullScreen={false}
        loading="lazy"
        title="1147 Budapest, Ilosvai Selymes utca 110."
      />
      <Link to={"/kapcsolat"} className={"vaspred-channel-link"}>Nagyobb térkép és útvonaltervezés →</Link>
    </div>
  )
}

export default function Kapcsolat() {
  return (
    <div className={"pad-1"} style={{fontSize:"1.3rem"}}>
      <div className={"title"}>Kapcsolat</div>

      <ContactInfo/>

      <div className={"home-row home-row-secondary mb-1p4"}>
        <PaxTvBox/>
        <SolaRadioBox/>
      </div>
    </div>
  )
}
