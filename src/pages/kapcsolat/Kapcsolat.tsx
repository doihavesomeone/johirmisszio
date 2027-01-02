import React from "react";
import {Link} from "react-router-dom";
import "./Kapcsolat.css"
import {rightSideLinksImages as rsli} from "../../assets"
import {alkalmak} from "../../alkalmak"

const MAP_EMBED_SRC = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2693.9143952073914!2d19.11080431594233!3d47.53052960122251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741db7404e25a97%3A0x24479a2baf4d744b!2sBudapesti%20Evang%C3%A9liumi%20Baptista%20Gy%C3%BClekezet!5e0!3m2!1shu!2shu!4v1628354430589!5m2!1shu!2shu"
const DIRECTIONS_URL = "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("1147 Budapest, Ilosvai Selymes utca 110.")

function ContactLines() {
  return (
    <div className={"contact-lines"}>
      <div>Cím: <b>1147 Budapest, Ilosvai Selymes utca{"\u00a0"}110.</b></div>
      <div>Telefonszám: <a href={"tel:+36202695623"}>+36 20 269 5623</a></div>
      <div>E-mail cím: <a href={"mailto:ddlee@goodnews.or.kr"}>ddlee@goodnews.or.kr</a></div>
    </div>
  )
}

function ChurchMap() {
  return (
    <iframe
      className={"church-map"}
      src={MAP_EMBED_SRC}
      width="100%"
      style={{"border": 0}}
      allowFullScreen={false}
      loading="lazy"
      title="1147 Budapest, Ilosvai Selymes utca 110."
    />
  )
}

export function ContactInfo() {
  return (
    <div className={"home-box contact-compact"}>
      <div className={"home-box-title"}>Elérhetőség</div>
      <ContactLines/>
      <ChurchMap/>
      <Link to={"/kapcsolat"} className={"vaspred-channel-link"}>Nagyobb térkép és útvonaltervezés</Link>
    </div>
  )
}

function PaxTvBox() {
  return (
    <div className={"home-box media-box media-box-tv"}>
      <div className={"media-box-video"}>
        <iframe
          src="https://www.youtube.com/embed/VguWn9Bz58U"
          title="Pax TV - Gospel Cafe"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div>
        <div className={"home-box-title"}>Gospel Cafe a Pax{"\u00a0"}TV-n</div>
        <div>Hétfő <b>20:00</b></div>
        <div>Szerda <b>16:30</b></div>
      </div>
    </div>
  );
}

function SolaRadioBox() {
  return (
    <div className={"home-box media-box"}>
      <img src={rsli.solaradio} alt={"Sola Rádió"}/>
      <div>
        <div className={"home-box-title"}>Jó Hír a Sola Rádión</div>
        <div>Csütörtök <b>16:05</b></div>
        <div>Vasárnap <b>13:05</b></div>
        <a href={"https://solaradio.hu/"} target={"_blank"} rel={"noreferrer"}
           className={"vaspred-channel-link"}>Élő adás a Sola Rádió oldalán</a>
      </div>
    </div>
  );
}

export default function Kapcsolat() {
  return (
    <>
      <div className={"title"}>Kapcsolat</div>

      <div className={"contact-grid"}>
        <div className={"home-box contact-details"}>
          <div className={"home-box-title"}>Elérhetőség</div>
          <ContactLines/>
          <a href={DIRECTIONS_URL} target={"_blank"} rel={"noreferrer"}
             className={"folyoirat-btn brown-btn contact-directions"}>Útvonaltervezés</a>
        </div>

        <div className={"home-box contact-times"}>
          <div className={"home-box-title"}>Gyülekezeti alkalmak</div>
          {alkalmak.map(a => <div className={"contact-time"} key={a.nev}>
            <b>{a.nev}</b><span>{a.nap} {a.ido}</span>
          </div>)}
        </div>

        <div className={"contact-map"}><ChurchMap/></div>

        <PaxTvBox/>
        <SolaRadioBox/>
      </div>
    </>
  )
}
