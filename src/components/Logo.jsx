import markLight from '../assets/brand/logo-mark-light.svg'
import fullNight from '../assets/brand/logo-full-night.svg'

const SOURCES = { 'on-night': fullNight, 'mark-light': markLight }

export default function Logo({ variant = 'on-night', height = 32 }) {
  return <img src={SOURCES[variant]} alt="NuVique" height={height} style={{ height, width: 'auto' }} decoding="async" />
}
