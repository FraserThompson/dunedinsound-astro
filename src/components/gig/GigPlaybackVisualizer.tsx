import { useStore } from '@nanostores/preact'
import { computed } from 'nanostores'
import { useMemo } from 'preact/hooks'
import { playerState } from '../player/playerStore'
import PlayerVisualizer from '../player/PlayerVisualizer'

interface Props {
	artistId?: string
	gigId?: string
	height?: number
	lineColor?: string
}

export default function GigPlaybackVisualizer({ artistId, gigId, height, lineColor }: Props) {
	const isPlayingStore = useMemo(
		() =>
			computed(playerState, (state) => {
				const track = state.playlist[state.selectedTrack]
				return state.playing && (artistId ? track?.artist?.id === artistId : true) && (gigId ? track?.gig?.id === gigId : true)
			}),
		[artistId, gigId]
	)
	const isPlaying = useStore(isPlayingStore)
	if (!isPlaying) return null

	return (
		<div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
			<PlayerVisualizer height={height || 27} lineColor={lineColor || "rgba(0, 0, 0, 0.4)"} />
		</div>
	)
}
