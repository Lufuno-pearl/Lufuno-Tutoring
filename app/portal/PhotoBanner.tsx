// Real-photo banner shown at the top of a feature screen.
export default function PhotoBanner({ name, pos = 'center 30%', height = 150 }: { name: string; pos?: string; height?: number }) {
  return <img src={`/photos/${name}.jpg`} alt="" style={{ width: '100%', height, objectFit: 'cover', objectPosition: pos, borderRadius: 16, display: 'block', margin: '0 0 12px' }} />
}
