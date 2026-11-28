'use client'

import type { ShopItem as APIShopItem } from '@/lib/flexi-api'
import type { EquipmentSlot } from '@/backend/domain'

export type ShopItem = Omit<APIShopItem, 'slot'> & { slot: EquipmentSlot }

export type IconName =
  | 'home'
  | 'trophy'
  | 'user'
  | 'users'
  | 'plus'
  | 'bolt'
  | 'flame'
  | 'heart'
  | 'comment'
  | 'bag'
  | 'lock'
  | 'search'
  | 'globe'
  | 'check'

export function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
      </>
    ),
    trophy: (
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Zm-3 1h3v5H7a2 2 0 0 1-2-2V5Zm11 0h3v3a2 2 0 0 1-2 2h-1M12 13v5m-4 2h8" />
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    bolt: <path d="m13 2-8 11h6l-1 9 8-12h-6l1-8Z" />,
    flame: (
      <path d="M12 22c4.1 0 7-2.9 7-7.2 0-3.4-2-6.4-5.8-9.8.2 3-1.5 4.2-2.5 2C9.3 8.8 5 11.2 5 15.3 5 19.2 7.9 22 12 22Z" />
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    comment: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />,
    bag: (
      <>
        <path d="M5 8h14l-1 13H6L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

export function AvatarArt({
  avatar,
  evolved = false,
  focus,
}: {
  avatar: string
  evolved?: boolean
  focus?: 'arms' | 'chest' | 'legs' | null
}) {
  const hasFocusArt = focus && (avatar !== 'turtle' || focus === 'arms')
  const src = hasFocusArt
    ? `/avatars/focus/${avatar}-${focus}.png`
    : `/avatars/${avatar}-${evolved ? 'evolved' : 'starter'}.png`
  return (
    <img
      className="avatar-img"
      src={src}
      alt={`${focus ? `${focus}-focused` : evolved ? 'Evolved' : 'Starter'} ${avatar} avatar`}
    />
  )
}

export type Equipped = Partial<Record<ShopItem['slot'], string>>

export function FittedAvatar({
  avatar,
  evolved = false,
  focus,
  items,
  equipped,
  preview,
}: {
  avatar: string
  evolved?: boolean
  focus?: 'arms' | 'chest' | 'legs' | null
  items: ShopItem[]
  equipped: Equipped
  preview?: ShopItem | null
}) {
  const active = Object.values(equipped)
    .map((id) => items.find((item) => item.id === id))
    .filter((item): item is ShopItem => Boolean(item))
  const layers = preview
    ? [...active.filter((item) => item.slot !== preview.slot), preview]
    : active
  const background = layers.find((item) => item.slot === 'background')
  const hasFocusArt = focus && (avatar !== 'turtle' || focus === 'arms')
  const src = hasFocusArt
    ? `/avatars/focus/${avatar}-${focus}.png`
    : `/avatars/${avatar}-${evolved ? 'evolved' : 'starter'}.png`
  return (
    <div
      className={`fitted-avatar fit-${avatar} ${evolved || hasFocusArt ? 'fit-grown' : 'fit-starter'} ${background ? `scene-${background.styleKey}` : ''}`}
      style={
        background
          ? ({
              '--scene-a': background.primaryColor,
              '--scene-b': background.accentColor,
            } as React.CSSProperties)
          : undefined
      }
    >
      <svg
        className="avatar-composite"
        viewBox="0 0 100 100"
        role="img"
        aria-label={`${hasFocusArt ? `${focus}-focused` : evolved ? 'Evolved' : 'Starter'} ${avatar} avatar${layers.length ? ` wearing ${layers.map((item) => item.name).join(', ')}` : ''}`}
      >
        <image href={src} width="100" height="100" preserveAspectRatio="xMidYMid meet" />
        {layers
          .filter((item) => item.slot !== 'background')
          .map((item) => (
            <GarmentLayer item={item} key={item.id} />
          ))}
      </svg>
    </div>
  )
}

// The garment paths use the avatar's 100 × 100 coordinate system. Frame each
// piece around its own artwork when the catalog displays it on its own.
const accessoryFrames: Record<string, string> = {
  'off-duty-cap': '26 3 54 31',
  'hydration-buddy': '60 39 28 31',
  'find-your-flow-mat': '57 36 31 38',
  'training-cape': '16 30 68 60',
  'pulse-headband': '27 10 46 21',
}

export function ItemThumbnail({ item }: { item: ShopItem }) {
  if (item.slot === 'background') {
    return <div className="scene-thumbnail" style={{
      background: `linear-gradient(145deg, ${item.primaryColor}, ${item.accentColor})`,
    }} />
  }
  const frames = { top: '20 29 60 43', bottom: '22 54 56 31', shoes: '17 75 66 26' }
  const frame = item.slot === 'accessory'
    ? accessoryFrames[item.styleKey] ?? '10 37 80 32'
    : frames[item.slot]
  return (
    <svg className="item-thumbnail" viewBox={frame} aria-hidden="true">
      <GarmentLayer item={item} />
    </svg>
  )
}

function GarmentLayer({ item }: { item: ShopItem }) {
  if (item.slot === 'top')
    return (
      <g className={`garment top ${item.styleKey}`}>
        <path
          d="M32 40 Q50 32 68 40 L73 58 Q65 66 50 64 Q35 66 27 58Z"
          fill={item.primaryColor}
          stroke={item.accentColor}
          strokeWidth="1.6"
        />
        <path d="M36 41 Q50 50 64 41" fill="none" stroke={item.accentColor} strokeWidth="2" />
      </g>
    )
  if (item.slot === 'bottom')
    return (
      <g className="garment bottom">
        <path
          d="M34 62 Q50 66 66 62 L70 76 L55 77 L50 69 L45 77 L30 76Z"
          fill={item.primaryColor}
          stroke={item.accentColor}
          strokeWidth="1.5"
        />
      </g>
    )
  if (item.slot === 'shoes')
    return (
      <g
        className="garment shoes"
        fill={item.primaryColor}
        stroke={item.accentColor}
        strokeWidth="1.2"
      >
        <ellipse cx="37" cy="88" rx="12" ry="5" />
        <ellipse cx="64" cy="88" rx="12" ry="5" />
      </g>
    )
  if (item.styleKey === 'off-duty-cap')
    return (
      <g fill={item.primaryColor} stroke={item.accentColor} strokeWidth="1.3">
        <path d="M33 23a16 14 0 0 1 32 0Z" />
        <path d="M34 22q15-4 31 0l8 3q-14 4-39 0Z" />
      </g>
    )
  if (item.styleKey === 'hydration-buddy')
    return (
      <g fill={item.primaryColor} stroke={item.accentColor} strokeWidth="1.2">
        <rect x="69" y="47" width="10" height="18" rx="3" />
        <rect x="71" y="44" width="6" height="4" rx="1" fill="#eee9df" />
      </g>
    )
  if (item.styleKey === 'find-your-flow-mat')
    return (
      <g fill={item.primaryColor} stroke={item.accentColor} strokeWidth="1.2" transform="rotate(-16 72 55)">
        <rect x="68" y="42" width="9" height="25" rx="3" />
        <ellipse cx="72.5" cy="44" rx="4.5" ry="2" />
        <path d="M68 54h9" />
      </g>
    )
  if (item.styleKey === 'training-cape')
    return (
      <path
        className="garment cape"
        d="M32 38 Q50 45 68 38 L77 76 Q50 88 23 76Z"
        fill={item.primaryColor}
        stroke={item.accentColor}
        strokeWidth="1.5"
        opacity=".85"
      />
    )
  if (item.styleKey === 'pulse-headband')
    return (
      <path
        className="garment headband"
        d="M34 22 Q50 13 66 22"
        fill="none"
        stroke={item.primaryColor}
        strokeWidth="4"
        strokeLinecap="round"
      />
    )
  return (
    <g className="garment gloves" fill={item.primaryColor} stroke={item.accentColor}>
      <ellipse cx="25" cy="53" rx="6" ry="8" />
      <ellipse cx="75" cy="53" rx="6" ry="8" />
    </g>
  )
}
