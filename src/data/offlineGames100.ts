export type OfflineGameEngine =
  | 'dino'
  | 'surf'
  | 'shooter'
  | 'flappy'
  | 'snake'
  | 'brick'
  | 'dodge'
  | 'pong'
  | 'jumper'
  | 'aim';

export interface OfflineGameSpec {
  id: string;
  num: number;
  title: string;
  engine: OfflineGameEngine;
  engineLabel: string;
  errorCode: string;
  controlsHint: string;
  accent: string;
  secondary: string;
  speedScale: number;
  gravityScale: number;
  density: number;
  darkDefault: boolean;
}

const ENGINE_META: Record<
  OfflineGameEngine,
  {
    label: string;
    controls: string;
    names: string[];
    errors: string[];
  }
> = {
  dino: {
    label: 'Dino Runner',
    controls: 'Space / ↑ / Tap to Jump',
    names: [
      'Chrome T-Rex Classic', 'Night Desert Dino', 'Cyber Rex 404', 'Moon Gravity Dino',
      'Turbo Cactus Sprint', 'Neon Raptor Dash', 'Glitch Fossil Run', 'Obsidian Rex',
      'Solar Flare Dino', 'Matrix Dino Overdrive',
    ],
    errors: [
      'ERR_INTERNET_DISCONNECTED', 'NO_SIGNAL_TREX', 'DNS_PROBE_OFFLINE', 'CACHE_EMPTY_404',
      'TURBO_TIMEOUT', 'RAPTOR_ERR_503', 'GLITCH_OFFLINE', 'DARK_MODE_TREX',
      'SOLAR_OUTAGE', 'NET_RESET_LOOP',
    ],
  },
  surf: {
    label: 'Edge Surf',
    controls: '← / → or A / D to Steer',
    names: [
      'Edge Surf Classic', 'Kraken Chase Surf', 'Iceberg Slalom', 'Sunset Wave Dash',
      'Midnight Bay Surf', 'Whirlpool Dodge', 'Cyber Wake Rider', 'Storm Reef Surf',
      'Turbo Jet Ski 404', 'Coral Packet Ride',
    ],
    errors: [
      'ERR_NETWORK_CHANGED', 'EDGE_NO_SIGNAL', 'FROZEN_GATEWAY', 'SUNSET_OFFLINE',
      'ABYSS_DISCONNECTED', 'VORTEX_404', 'WAKE_TIMEOUT', 'STORM_DROP_PACKETS',
      'TURBO_OFFLINE', 'REEF_UNREACHABLE',
    ],
  },
  shooter: {
    label: 'Space 404',
    controls: '← / → Move · Auto + Space Laser',
    names: [
      'Firefox Space 404', 'Packet Blaster', 'Firewall Defender', 'Asteroid Interceptor',
      'Neon Invader Swarm', 'Laser Glitch Hunter', 'Drone Matrix Defense', 'Zero-Ping Starfighter',
      'Crimson Nova Cannon', 'Botnet Eraser',
    ],
    errors: [
      'ERR_CONNECTION_REFUSED', 'PORT_443_CLOSED', 'FIREWALL_BREACH', 'ASTEROID_DROPPED',
      'INVADER_404', 'LASER_SYNC_LOST', 'DRONE_TIMEOUT', 'PING_INFINITE',
      'NOVA_OFFLINE', 'GATEWAY_BLOCKED',
    ],
  },
  flappy: {
    label: 'Flappy Packet',
    controls: 'Space / ↑ / Click to Flap',
    names: [
      'YouTube Offline Bird', 'Router Pipe Hop', 'Cloud Glitch Wing', 'Server Stack Flyer',
      'Cyber Owl 404', 'Turbo Bee Runner', 'Fiber Optic Bird', 'Dark Tunnel Flap',
      'Neon Sparrow Hop', 'Byte Wing Escape',
    ],
    errors: [
      'YT_OFFLINE_BUFFER', 'ROUTER_HOP_ERR', 'CLOUD_UNREACHABLE', 'STACK_OVERFLOW_404',
      'OWL_NO_HOST', 'PING_TIMEOUT_999', 'FIBER_CUT', 'TUNNEL_DOWN',
      'SPARROW_404', 'BYTE_LOST',
    ],
  },
  snake: {
    label: 'Cyber Snake',
    controls: 'Arrow Keys / WASD to Turn',
    names: [
      'Nokia Offline Snake', 'Cyber Python 404', 'Emerald Bit Eater', 'Neon Matrix Viper',
      'Turbo Data Worm', 'Ruby Loop Serpent', 'Midnight Grid Snake', 'Quantum Byte Snake',
      'Golden Terminal Worm', 'Retro Pixel Cobra',
    ],
    errors: [
      'NOKIA_OFFLINE_MODE', 'PYTHON_ERR_404', 'BIT_STREAM_HALT', 'MATRIX_NO_LINK',
      'TURBO_LOOPBACK', 'SOCKET_CLOSED', 'GRID_DISCONNECTED', 'QUANTUM_OFFLINE',
      'TTY_DISCONNECT', 'COBRA_NET_ERR',
    ],
  },
  brick: {
    label: 'Firewall Break',
    controls: '← / → or Mouse Move Paddle',
    names: [
      'Atari 404 Breakout', 'Firewall Smasher', 'Neon Arkanoid Grid', 'Titanium Wall Break',
      'Prism Ricochet', 'Laser Paddle Break', 'Cyber Proxy Smash', 'Crimson Brick Rush',
      'Hyper Bounce 404', 'Matrix Block Buster',
    ],
    errors: [
      'FIREWALL_403_LOCK', 'PROXY_WALL_ERR', 'ARKANOID_OFFLINE', 'TITANIUM_TIMEOUT',
      'PRISM_DROP', 'PADDLE_NO_PING', 'GATEWAY_BLOCK', 'CRIMSON_DENIED',
      'HYPER_404', 'BLOCKED_ORIGIN',
    ],
  },
  dodge: {
    label: 'Meteor Dodge',
    controls: '← / → or A / D to Dodge',
    names: [
      'DNS Meteor Shower', 'Acid Packet Rain', 'Orbital Debris Run', 'Firewall Ember Dodge',
      'Cyber Shrapnel Survive', 'Void Shard Escape', 'Neon Hailstorm 404', 'Satellite Fall Run',
      'Plasma Drop Dodge', 'Zero-Wifi Meteor Field',
    ],
    errors: [
      'DNS_METEOR_ERR', 'PACKET_RAIN_100', 'ORBIT_OFFLINE', 'EMBER_FAULT',
      'SHRAPNEL_404', 'VOID_NO_ROUTE', 'HAIL_DISCONNECT', 'SAT_SIGNAL_LOST',
      'PLASMA_ERR', 'WIFI_OFF_SHIELD',
    ],
  },
  pong: {
    label: 'Bot Pong',
    controls: '↑ / ↓ or Mouse Move Paddle',
    names: [
      'Offline Bot Pong', 'Neon Table Duel', 'Turbo Ping-Pong 404', 'Cyber Squash Rally',
      'Zero-Latency Pong', 'Midnight Arcade Pong', 'Plasma Court Duel', 'Laser Ping Master',
      'Retro CRT Pong', 'Overclocked Rally',
    ],
    errors: [
      'PING_IS_OFFLINE', 'TABLE_NO_PEER', 'RTT_9999MS', 'LOCALHOST_DUEL',
      'ZERO_PING_BOT', 'CRT_NO_SIGNAL', 'PLASMA_MATCH_404', 'PONG_TIMEOUT',
      'RETRO_DISCONNECT', 'BOT_FALLBACK',
    ],
  },
  jumper: {
    label: 'Cloud Jumper',
    controls: '← / → or A / D to Steer',
    names: [
      'Doodle 404 Climb', 'Cloud Hop Offline', 'Spring Server Tower', 'Cyber Jetpack Jump',
      'Neon Stair Ascent', 'Orbit Platform Hop', 'Sky Packet Climb', 'Glitch Tower Jump',
      'Crimson Bounce Sky', 'Infinite Uplink Jump',
    ],
    errors: [
      'UPLOAD_FAILED_404', 'CLOUD_SYNC_ERR', 'SERVER_TOWER_DOWN', 'JETPACK_NO_FUEL',
      'STAIR_DISCONNECT', 'ORBIT_DROPPED', 'SKY_NO_SIGNAL', 'GLITCH_CLIMB',
      'UPLINK_OFFLINE', 'ASYNC_WAIT_404',
    ],
  },
  aim: {
    label: 'Bug Squash',
    controls: 'Click / Tap Targets Fast',
    names: [
      'Chrome Bug Squash', '404 Glitch Sniper', 'Virus Pop Arena', 'Zero-Ping Aim Lab',
      'Packet Target Lock', 'Trojan Tap Buster', 'Cyber Reflex Test', 'Red Alert Swarm',
      'Quantum Node Aim', 'Kernel Panic Buster',
    ],
    errors: [
      'BUG_EXPLOIT_404', 'GLITCH_INJECTED', 'VIRUS_OFFLINE', 'AIM_NO_SERVER',
      'LOCK_TIMEOUT', 'TROJAN_ERR', 'REFLEX_BENCH', 'ALERT_PANIC',
      'NODE_UNREACHABLE', 'KERNEL_OFFLINE',
    ],
  },
};

const PALETTES = [
  { a: '#E0313F', b: '#38BDF8' },
  { a: '#10B981', b: '#FDE68A' },
  { a: '#2563EB', b: '#FF8A93' },
  { a: '#F59E0B', b: '#38BDF8' },
  { a: '#7C3AED', b: '#4ADE80' },
  { a: '#EC4899', b: '#22D3EE' },
  { a: '#06B6D4', b: '#F43F5E' },
  { a: '#84CC16', b: '#FBBF24' },
  { a: '#F97316', b: '#A855F7' },
  { a: '#E11D48', b: '#34D399' },
];

const ENGINES: OfflineGameEngine[] = [
  'dino', 'surf', 'shooter', 'flappy', 'snake',
  'brick', 'dodge', 'pong', 'jumper', 'aim',
];

export const OFFLINE_GAMES_100: OfflineGameSpec[] = Array.from({ length: 100 }, (_, i) => {
  const num = i + 1;
  const engine = ENGINES[i % ENGINES.length];
  const variantIdx = Math.floor(i / ENGINES.length); // 0..9
  const meta = ENGINE_META[engine];
  const pal = PALETTES[(variantIdx + (i % 3)) % PALETTES.length];

  return {
    id: `G${String(num).padStart(3, '0')}`,
    num,
    title: meta.names[variantIdx],
    engine,
    engineLabel: meta.label,
    errorCode: meta.errors[variantIdx],
    controlsHint: meta.controls,
    accent: pal.a,
    secondary: pal.b,
    speedScale: Number((0.92 + variantIdx * 0.085).toFixed(2)),
    gravityScale: Number((0.9 + (variantIdx % 4) * 0.09).toFixed(2)),
    density: 1 + (variantIdx % 3),
    darkDefault: variantIdx % 2 === 1,
  };
});
