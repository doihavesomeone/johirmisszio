/* eslint-disable @typescript-eslint/no-unused-vars, jsx-a11y/anchor-is-valid, react/jsx-no-target-blank */
// noinspection ES6UnusedImports,DuplicatedCode

import React, {useEffect, useState} from 'react'
import {BrowserRouter as Router, Link, Route, Switch, useLocation} from 'react-router-dom';
import {useMediaQuery} from 'react-responsive'
import * as Util from "./util"
import useVideoLister, {playlistId} from "./videoLister"

import './App.css';

import socialIcons from "./assets/social_icons"

import JoHirFolyoirat from "./pages/johirf/JoHirFolyoirat";
import KikVagyunk from "./pages/rolunk/KikVagyunk";
import Hitvallas from "./pages/rolunk/Hitvallas";
import GraciasKorus from "./pages/gracias_korus/GraciasKorus";
import IYF from "./pages/iyf/IYF";
import Kapcsolat from "./pages/kapcsolat/Kapcsolat";
import {ContactInfo} from "./pages/kapcsolat/Kapcsolat";
import Konyvek from "./pages/konyvek/Konyvek";
import BizTetelek from "./pages/biz_tetelek/BizTetelek";
import NotFound from "./pages/NotFound";
import Szeminarium from "./pages/szeminarium/Szeminarium";
import JanosEvangeliuma from "./pages/predikaciok/JanosEvangeliuma";

function App() {
  return (
    <Router>
      <Layout/>
    </Router>
  );
}

function Layout() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      <header>
        <UpperHeader/>
        <LowerHeader/>
      </header>

      {!isHome && <SlimAlkalmakBar/>}

      <main className={"main"}>
        {isHome ? <HomePage/> : (
          <div className={"content-wrapper"}>
            <Switch>
              <Route path={"/rolunk/kikvagyunk"} exact component={KikVagyunk} />
              <Route path={"/rolunk/hitvallas"} exact component={Hitvallas} />

              <Route path={"/graciaskorus"} exact component={GraciasKorus}/>
              <Route path={"/iyf"} exact component={IYF}/>
              <Route path={"/kapcsolat"} exact component={Kapcsolat}/>

              <Route path={"/janosevangeliuma"} exact component={JanosEvangeliuma}/>
              <Route path={"/konyvek"} exact component={Konyvek}/>
              <Route path={"/johirfolyoirat"} exact component={JoHirFolyoirat} />
              <Route path={"/bizonysagtetelek"} exact component={BizTetelek} />
              <Route path={"/szeminariumok"} exact component={Szeminarium}/>

              <Route component={NotFound}/>
            </Switch>
          </div>
        )}
      </main>
    </>
  );
}

function SlimAlkalmakBar() {
  return (
    <div className={"slim-alkalmak-bar"}>
      <b>Istentisztelet</b> vasárnap 10:30 · <b>Ifi-alkalom</b> csütörtök 18:30 ·{" "}
      <b>Bibliaóra</b> szombat 19:00 · <b>Biblia-kör</b> szerda 19:00
    </div>
  );
}

function UpperHeader() {
  return <div className={"header1"}>
    <div className={"header1-wrapper"}>
      <div className={"logo-wrapper"}>
        {/*<img src={logo} alt={"logo"} className={"logo"}/>*/}
        <Link to={"/"} className={"logo-text"}>Budapesti Jó Hír Misszió Baptista Gyülekezet</Link>
      </div>
      <div className={"social-wrapper"}>
        <a href={"https://www.facebook.com/johirmisszio"} target={"_blank"} rel="noreferrer">
          <img src={socialIcons.facebook} alt={"FB"}/>
        </a>
        <a href={"https://www.youtube.com/channel/UC9WnTUJAxyL9f1-mIKvW9cQ"} target={"_blank"} rel="noreferrer">
          <img src={socialIcons.youtube} alt={"YT"}/>
        </a>
        <a href={"https://www.instagram.com/iyf_hungary/"} target={"_blank"} rel="noreferrer">
          <img src={socialIcons.instagram} alt={"IG"}/>
        </a>
      </div>
    </div>
  </div>;
}

function LowerHeader() {
  return <div className={"header2"}>
    <nav className={"header2-wrapper"}>
      <DropdownLink text={"Rólunk"}>
        <Link to={"/rolunk/kikvagyunk"}>Bemutatkozó</Link>
        <Link to={"/rolunk/hitvallas"}>Hitvallás</Link>
      </DropdownLink>
      <DropdownLink text={"Prédikációk"}>
        <Link to={"/janosevangeliuma"}>János evangéliuma</Link>
        <Link to={"/konyvek"}>Könyvek</Link>
        <Link to={"/johirfolyoirat"}>Jó Hír folyóirat</Link>
        <Link to={"/bizonysagtetelek"}>Bizonyságtételek</Link>
        <Link to={"/szeminariumok"}>Szemináriumok</Link>
      </DropdownLink>
      <JHMLink text={"Kapcsolat"} href={"/kapcsolat"}/>
    </nav>
  </div>;
}

function DropdownLink(props: { text: string, children?: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const isMobile = useMediaQuery({query: '(max-width: 960px)'})

  const hoverHandlers = isMobile ? {} : {
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
  }
  const clickHandler = isMobile ? {onClick: () => setOpen(!open)} : {}

  return (
    <div
      className={"dropdown-link"}
      {...hoverHandlers}
      {...clickHandler}
    >
      {props.text}
      {open && <nav className={"dropdown"}>{props.children}</nav>}
    </div>
  )
}

const JHMLink = ({text, href = "/"}: { text: string, href?: string }) =>
  <div className={"link"}><Link to={href}>{text}</Link></div>

export type videosArrayType = {
  title: string,
  date: Date,
  videoLink: string,
  videoId: string,
}[]

function AlkalmakBand() {
  return (
    <div className={"alkalmak-band"}>
      <div className={"alkalmak-band-label"}>Gyülekezeti alkalmak</div>
      <div className={"alkalmak-band-item"}><b>Istentisztelet</b>Vasárnap 10:30</div>
      <div className={"alkalmak-band-item"}><b>Ifi-alkalom</b>Csütörtök 18:30</div>
      <div className={"alkalmak-band-item"}><b>Bibliaóra</b>Szombat 19:00</div>
      <div className={"alkalmak-band-item"}><b>Biblia-kör</b>Szerda 19:00</div>
    </div>
  );
}

function HomePage() {
  // noinspection JSUnusedLocalSymbols
  const [vasPredVideos, setVasPredVideos] = useState<videosArrayType>([])
  // noinspection JSUnusedLocalSymbols
  const [janosEvVideos, setJanosEvVideos] = useState<videosArrayType>([])

  useVideoLister(setVasPredVideos, setJanosEvVideos);

  return (
    <div className={"home-wrapper"}>
      <AlkalmakBand/>

      <div className={"home-row"}>
        <div className={"home-col"}>
          <div className={"vaspred-title"}>
            <b>Bemutatkozó</b>
          </div>
          <p>
            Gyülekezetünk 1996 óta szolgál Budapesten: mára egy családias, egyre nemzetközibb közösséggé
            nőttünk, ahol az igehirdetés és az Evangélium hirdetése áll a középpontban. Ha lelki otthonra és
            testvéri szeretetre vágysz, nálunk megtalálod a helyed.
          </p>
          <Link to={"/rolunk/kikvagyunk"} className={"vaspred-channel-link"}>Bővebben a gyülekezetről →</Link>
        </div>

        <div className={"home-col"}>
          <VideoListBox title={"Vasárnapi prédikáció"} igehirdeto={"Lee Daedoo pásztor"} videos={vasPredVideos}
                        listId={playlistId.VASPRED} linkLabel={"Több prédikáció a csatornán →"}/>
        </div>
      </div>

      <div className={"home-row"}>
        <div className={"home-col"}>
          <ContactInfo compact/>
        </div>
      </div>
    </div>
  );
}

export function VideoListBox({title, igehirdeto, videos, listId, linkLabel}: {
  title: string, igehirdeto: string, videos: videosArrayType, listId: string, linkLabel: string
}) {
  const [playingId, setPlayingId] = useState<string | null>(null)

  useEffect(() => {
    if (playingId === null && videos.length > 0) {
      setPlayingId(videos[0].videoId)
    }
  }, [videos, playingId])

  return (
    <>
      <div className={"vaspred-title"}>
        <b>{title}</b><br/>
        igehirdető:<br/><span>{igehirdeto}</span>
      </div>

      <div className={"vaspred-wrapper"}>
        {videos.map(v => <YoutubeVideo title={v.title} date={v.date} link={v.videoLink} videoId={v.videoId}
                                       playingId={playingId} onPlay={() => setPlayingId(v.videoId)} key={v.videoId}/>)}
      </div>
      <a href={`https://www.youtube.com/playlist?list=${listId}`} target={"_blank"} rel={"noreferrer"}
         className={"vaspred-channel-link"}>{linkLabel}</a>
    </>
  );
}

function YoutubeVideo(props: { title: string, date: Date, link: string, videoId: string, playingId: string | null, onPlay: () => void }) {
  const dateHunString = Util.dateToHuString(props.date)

  if (props.playingId === props.videoId) {
    return <div className={"vaspred-video-embed"}>
      <div className={"vaspred-embed-wrapper"}>
        <iframe
          src={`https://www.youtube.com/embed/${props.videoId}?autoplay=1`}
          title={props.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className={"vaspred-text-wrapper"}>
        <b>{props.title}</b><br/>
        {dateHunString}
      </div>
    </div>;
  }

  return <div className={"vaspred-video"}>
    <div className={"vaspred-text-wrapper"}>
      <b>{props.title}</b><br/>
      {dateHunString}
    </div>
    <button onClick={props.onPlay} className={"vaspred-playbtn brown-btn"} aria-label={`${props.title} lejátszása`}>▶</button>
  </div>;
}

export default App;
