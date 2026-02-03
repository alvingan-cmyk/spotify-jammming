import React from "react";
import "./Playlist.css";
import Tracklist from "../tracklist/TrackList";

export default function Playlist({
    playlistTracks,
    removeTrack,
    playlistName,
    setPlaylistName,
    onSavePlaylistTracks
}) {

    function handlePlaylistName(event) {
        setPlaylistName(event.target.value);
    }

    return (
        <div className="Playlist">
            <input value={playlistName}
                placeholder="New Playlist"
                onChange={handlePlaylistName}
            />

            <button 
            className="Playlist-save"
            onClick={onSavePlaylistTracks}
            >SAVE PLAYLIST</button>
            {/*  Add a TrackList component  */}
            <Tracklist
                listResults={playlistTracks}
                remove={true}
                removeTrack={removeTrack}
            />
        </div>
    );
}
