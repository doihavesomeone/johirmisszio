import React, {useEffect} from "react";
import axios from "axios";
import {videosArrayType} from "./App";

export default function useVideoLister(
  setVasPredVideos: React.Dispatch<React.SetStateAction<videosArrayType>>,
  setJanosEvVideos: React.Dispatch<React.SetStateAction<videosArrayType>>
) {
  useEffect(() => {
    Promise.all([fetchAllItems(playlistId.VASPRED), fetchAllItems(playlistId.JANOSEV)]).then(([vasPredItems, janosEvItems]) => {
      setVasPredVideos(generateVideoData(vasPredItems, playlistId.VASPRED))
      setJanosEvVideos(generateVideoData(janosEvItems, playlistId.JANOSEV))
    }).catch(console.error)
  }, [setVasPredVideos, setJanosEvVideos])
}

// Playlist position isn't reliable as a recency signal: items get appended at the
// end when added via the normal "Save to playlist" button, so we fetch every item
// and sort by each video's own publish date instead of trusting playlist order.
const fetchAllItems = async (listId: string): Promise<any[]> => {
  let items: any[] = []
  let pageToken: string | undefined = undefined
  do {
    const response: any = await axios.get("https://www.googleapis.com/youtube/v3/playlistItems", {
      params: {
        part: "snippet,contentDetails,status",
        playlistId: listId,
        maxResults: 50,
        pageToken,
        key: API_KEY
      }
    })
    items = items.concat(response.data.items)
    pageToken = response.data.nextPageToken
  } while (pageToken)
  return items
}

const generateVideoData = (items: any[], listId: string): videosArrayType => items
  .filter((item: any) => !item.status || item.status.privacyStatus === "public")
  .sort((a: any, b: any) => {
    const dateA = Date.parse(a.contentDetails?.videoPublishedAt || a.snippet.publishedAt)
    const dateB = Date.parse(b.contentDetails?.videoPublishedAt || b.snippet.publishedAt)
    return dateB - dateA
  })
  .slice(0, 3)
  .map((item: any) => {
    const title = item.snippet.title.replace(/^\d{4}\.\d{2}\.\d{2}\.?\s*/, "")
    const videoId = item.snippet.resourceId.videoId
    const videoLink = `https://www.youtube.com/watch?v=${videoId}&list=${listId}`
    const publishedAt = item.contentDetails?.videoPublishedAt || item.snippet.publishedAt
    const date = new Date(Date.parse(publishedAt))

    return {title, date, videoLink, videoId}
  });

const API_KEY = process.env.REACT_APP_YT_API_KEY
export const playlistId = {
  VASPRED: "PLfCg3yltQMK6xXRrxgvgK8PPUB0qffzdZ",
  JANOSEV: "PLfCg3yltQMK6juwGjWbp07G_Ln1LqdTz1"
}