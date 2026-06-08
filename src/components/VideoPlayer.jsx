// import React, { useEffect, useRef, useState } from 'react'
// import { FaCompress, FaExpand, FaPause, FaPlay, FaVolumeMute, FaVolumeUp } from 'react-icons/fa'

// const VideoPlayer = ({src}) => {
//     const videoRef = React.useRef(null)
//     const containerRef = useRef(null)
//     const [isPlaying, setIsPlaying] = useState(false)
//     const [volume, setVolume] = useState(1)
//     const [currentTime, setCurrentTime] = useState(0)
//     const [duration, setDuration] = useState(0)
//     const [isMuted, setIsMuted] = useState(false)
//     const [isFullScreen, setIsFullScreen] = useState(false)

//     useEffect(() => {
//         const video = videoRef.current
//         if (video) {
//             video.addEventListener('loadedmetadata', () => {
//                 setDuration(video.duration)
//             })
//             video.addEventListener('timeupdate', () => {
//                 setIsPlaying(false)

//             })
//         }
//     }, [])

//     // update time while playing
//     useEffect(() => {
//         const video = videoRef.current
//         if (video) {
//             video.addEventListener('timeupdate', () => {
//                 setCurrentTime(video.currentTime)
//             })
//         }
//     }, [])

//     //handle fullscreen changes
//     useEffect(() => {
//         const handleFullScreenChange = () => {
//             setIsFullScreen(!!document.fullscreenElement)
//         }

//         document.addEventListener('fullscreenchange', handleFullScreenChange)
//         return () => {
//             document.removeEventListener('fullscreenchange', handleFullScreenChange)
//         }
//     }, [])

//     const togglePlayPause=()=>{
//         const video=videoRef.current
//         video.paused?video.play():video.pause
//         setIsPlaying(!video.paused)
//     }

//     const handleVolumeChange = (e) => {
//         const newVolume = e.target.value
//         setVolume(newVolume)
//         videoRef.current.volume = newVolume
//         setIsMuted(newVolume === 0)
//     }

//     const toggleMute = () => {
//         videoRef.current.muted = !videoRef.current.muted
//         setIsMuted(!isMuted)
//         setVolume(isMuted ? 0 : 1)
//     }

//     const handleProgresslick = (e) => {
//         const rect = e.target.getBoundingClientReact()
//         const pos = (e.clientX - rect.left) / rect.width
//         videoRef.current.currentTime = pos * videoRef.current.duration
//     }

//     const toggleFullScreen = () => {
//         if (!document.FullscreenElement) {
//             containerRef.current.requestFullscreen()
//         } else {
//             document.exitFullscreen()
//         }
//     }

//     const formatTime = (time) => {
//         const minutes = Math.floor(time / 60)
//         const seconds = Math.floor(time % 60).toString().padStart(2, '0')
//         return `${minutes}:${seconds}`

//     }
//     return (
//         <div
//             ref={containerRef}
//             className='relative w-full mx-auto border border-neutral-600 bg-transparent group rounded-xl cursor-pointer overflow-hidden'
//             onDoubleClick={toggleFullScreen}>
//             {/* video */}
//             <video ref={videoRef}
//                 className='w-full aspect-video' onClick={togglePlayPause}
//             >
//                 <source src={src} type='video/mp4'/>
//             </video>

//             {/* controls */}
//             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-neutral-950/90 via-neutral-900/60 to-neutral-900/5 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
//             {/* progress bar */}
//             <div className="relative h-2 bg-neutral-300 w-full mb-4 cursor-pointer rounde-full" onClick={handleProgresslick}>

//                 <div className="absolute h-full bg-indigo-600 rounded-full" style={{width:`${(currentTime/duration)*100}%`}}></div>
//             </div>

//             <div className="flex items-center justify-between space-x-4 text-neutral-50">
//                 <div className="flex items-center space-x-4">
//                     <button onClick={togglePlayPause} className='cursor-pointer'>
//                         {isPlaying? 
//                         <FaPause className='w-6 h-6'/>:
//                         <FaPlay className='w-6 h-6'/>
//                         }
//                     </button>
//                     <div className="flex items-center space-x-2">
//                         <button onClick={toggleMute} className='cursor-pointer'>
//                         {isMuted ?
//                         <FaVolumeMute className='w-5 h-5'/>:
//                         <FaVolumeUp  className='w-5 h-5'/>
//                     }

//                         </button>
//                         <input type="range"
//                         volume={volume} onChange={handleVolumeChange}
//                         min="0" max="1"
//                         step="0.1"
//                         className='w-24 h-2 rounded-full neutral-300 appearance-none cursor-pointer' />
//                     </div>
//                 </div>

//                 <div className="flex items-center space-x-4">
//                     <span>
//                         {formatTime(currentTime)}/{formatTime(duration)}
//                     </span>
//                     <button  onClick={toggleFullScreen} className='cursor-pointer'>
//                         {isFullScreen? 
//                         <FaCompress className='w-5 h-5'/>:
//                         <FaExpand className='w-5 h-5'/>
//                         }
//                     </button>
//                 </div>
//             </div>
//             </div>
//         </div>
//     )
// }

// export default VideoPlayer