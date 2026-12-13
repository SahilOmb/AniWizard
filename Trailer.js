import { useParams } from "react-router-dom";
import ReactPlayer from 'react-player';
import './Trailer.css';
import React from "react";

const Trailer = () => {
    // 1. FIXED: Changed userParams to useParams
    let param = useParams(); 
    const key = param.ytTrailerId;

    return (
        <div className="reactPlayer">
            {/* 2. FIXED: Corrected ternary operator syntax and ReactPlayer brackets */}
            {key != null ? (
                <ReactPlayer 
                    controls={true} 
                    playing={true} 
                    url={`https://youtube.com${key}`}
                    width='100%' 
                    height='100%'
                />
            ) : null}
        </div>
    );
}

export default Trailer;
