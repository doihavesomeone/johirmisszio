/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {useState} from "react";
import useVideoLister, {playlistId} from "../../videoLister";
import {VideoListBox, videosArrayType} from "../../App";

export default function JanosEvangeliuma() {
  // noinspection JSUnusedLocalSymbols
  const [vasPredVideos, setVasPredVideos] = useState<videosArrayType>([])
  // noinspection JSUnusedLocalSymbols
  const [janosEvVideos, setJanosEvVideos] = useState<videosArrayType>([])

  useVideoLister(setVasPredVideos, setJanosEvVideos);

  return (
    <div className={"pad-1"}>
      <VideoListBox title={"János evangéliuma"} igehirdeto={"Park Ock Soo"} videos={janosEvVideos}
                    listId={playlistId.JANOSEV} linkLabel={"Több rész a csatornán →"}/>
    </div>
  )
}
