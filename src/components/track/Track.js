import React from 'react'
import './Track.css';

export default function Track({ track, remove, addTrack, removeTrack }) {

    function handleAddTrack() {
        addTrack(track);
    }

    function handleRemoveTrack() {
        removeTrack(track);
    }

    return (
        <>
            <div className="Track">
                <div className="Track-information">
                    <h3>
                        {/* track name will go here */}
                        {track.name}
                    </h3>
                    <p>
                        {/* track artist will go here | track album will go here */}
                        {track.artist} | {track.album}
                    </p>
                </div>

                {/* Once the condition on the left is met, carry out the action on the right */}
                {(remove && track["name"] !== "No results found") && (<button className="Track-action" onClick={handleRemoveTrack}> - </button>)}
                {(!remove && track["name"] !== "No results found") && (<button className="Track-action" onClick={handleAddTrack}> + </button>)}

            </div>
        </>
    )
}
