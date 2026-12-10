import type { PlayerAudio } from '@src/util/collection'
import PlayIcon from '~icons/iconoir/play'
import PauseIcon from '~icons/iconoir/pause'
import { usePlayer } from '../player/usePlayer'
import { artistPlayButton } from './ArtistPlayButton.css'

interface Props {
	track: PlayerAudio
}

export default function ArtistPlayButton({ track }: Props) {
	const { playlist, selectedTrack, playing, playPause, addTracksToPlaylist } = usePlayer()
	const isSelected = playlist[selectedTrack]?.id === track.id
	const isPlaying = isSelected && playing
	const label = `${isPlaying ? 'Pause' : 'Play'} ${track.title}`

	return (
		<button
			type="button"
			title={label}
			className={artistPlayButton}
			aria-label={label}
			onClick={(e) => {
				e.preventDefault()
				e.stopPropagation()
				if (isSelected) {
					playPause()
				} else {
					addTracksToPlaylist([track], true)
				}
			}}
		>
			{isPlaying ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
		</button>
	)
}
