import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface BasketballClipProps {
  clip_id: string;
  category: string;
  title: string;
  transcript: string;
  tags: string[];
}

const CATEGORY_COLORS: Record<string, { accent: string; badge: string }> = {
  'clutch-celebration': { accent: '#f59e0b', badge: 'CLUTCH' },
  'mamba-mentality': { accent: '#a855f7', badge: 'MAMBA' },
  'turkish-stars': { accent: '#ef4444', badge: 'TURKISH STARS' },
  'coach-reaction': { accent: '#3b82f6', badge: 'COACH' },
  'commentary-meme': { accent: '#10b981', badge: 'BROADCAST' },
  'reaction-emotion': { accent: '#ec4899', badge: 'REACTION' },
  fallback: { accent: '#64748b', badge: 'FALLBACK' },
};

export const BasketballClip: React.FC<BasketballClipProps> = ({
  clip_id,
  category,
  title,
  transcript,
  tags,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const theme = CATEGORY_COLORS[category] || {
    accent: '#c8102e',
    badge: (category || 'NBA QA').toUpperCase(),
  };

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const ballProgress = interpolate(frame, [20, 150], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ballX = interpolate(ballProgress, [0, 0.5, 1], [220, 560, 900]);
  const ballY =
    interpolate(ballProgress, [0, 0.5, 1], [420, 180, 260]) -
    Math.sin(ballProgress * Math.PI) * 90;

  const player1X = interpolate(frame, [0, 120], [200, 380], {
    extrapolateRight: 'clamp',
  });
  const player2X = interpolate(frame, [30, 150], [480, 340], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const words = transcript.split(' ');
  const visibleWordCount = Math.floor(
    interpolate(frame, [15, durationInFrames - 30], [0, words.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(135deg, #0b1120 0%, #172554 50%, #4c0519 100%)',
        color: '#f8fafc',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        opacity: fadeOut,
        padding: 48,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Broadcast Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              backgroundColor: '#c8102e',
              color: '#fff',
              fontWeight: 800,
              fontSize: 22,
              padding: '8px 18px',
              borderRadius: 6,
              letterSpacing: 1.5,
            }}
          >
            NBA QA
          </div>
          <div
            style={{
              backgroundColor: theme.accent,
              color: '#0f172a',
              fontWeight: 800,
              fontSize: 18,
              padding: '6px 14px',
              borderRadius: 6,
              letterSpacing: 1,
            }}
          >
            {theme.badge}
          </div>
        </div>
        <div
          style={{
            fontSize: 18,
            color: '#94a3b8',
            fontWeight: 600,
            fontFamily: 'monospace',
          }}
        >
          {clip_id} • {Math.floor(frame / fps)}s
        </div>
      </div>

      {/* Center: Animated Basketball Half-Court & Play Diagram */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          marginTop: 24,
          marginBottom: 24,
          borderRadius: 16,
          backgroundColor: 'rgba(15, 23, 42, 0.72)',
          border: '2px solid rgba(255,255,255,0.12)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="1120"
          height="400"
          viewBox="0 0 1120 400"
          style={{ width: '100%', height: '100%' }}
        >
          {/* Court lines */}
          <rect
            x="40"
            y="20"
            width="1040"
            height="360"
            rx="12"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="3"
          />
          <line
            x1="560"
            y1="20"
            x2="560"
            y2="380"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2"
            strokeDasharray="8 8"
          />
          <circle
            cx="560"
            cy="200"
            r="60"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
          {/* Right Hoop & 3pt Arc */}
          <path
            d="M 1080 70 A 180 180 0 0 0 1080 330"
            fill="none"
            stroke="rgba(245, 158, 11, 0.45)"
            strokeWidth="3"
          />
          <circle
            cx="1020"
            cy="200"
            r="14"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="4"
          />

          {/* Pass / Shot Trajectory */}
          <path
            d="M 220 300 Q 560 80 1020 200"
            fill="none"
            stroke={theme.accent}
            strokeWidth="3"
            strokeDasharray="10 8"
            opacity="0.7"
          />

          {/* Offense Player (O) */}
          <circle
            cx={player1X}
            cy="280"
            r="20"
            fill="#1d4ed8"
            stroke="#ffffff"
            strokeWidth="3"
          />
          <text
            x={player1X}
            y="286"
            textAnchor="middle"
            fill="#fff"
            fontSize="16"
            fontWeight="bold"
          >
            PG
          </text>

          {/* Screener / Wing (X) */}
          <circle
            cx={player2X}
            cy="150"
            r="20"
            fill="#c8102e"
            stroke="#ffffff"
            strokeWidth="3"
          />
          <text
            x={player2X}
            y="156"
            textAnchor="middle"
            fill="#fff"
            fontSize="16"
            fontWeight="bold"
          >
            C
          </text>

          {/* Animated Basketball */}
          <circle
            cx={ballX}
            cy={ballY}
            r="14"
            fill="#f97316"
            stroke="#1e293b"
            strokeWidth="2.5"
          />
        </svg>

        {/* Title Overlay */}
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 32,
            right: 32,
            transform: `translateY(${interpolate(titleSpring, [0, 1], [20, 0])}px)`,
            opacity: titleSpring,
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              lineHeight: 1.2,
              textShadow: '0 2px 12px rgba(0,0,0,0.8)',
            }}
          >
            {title}
          </div>
        </div>
      </div>

      {/* Bottom Broadcast Lower-Third: Kinetic Transcript + Tags */}
      <div
        style={{
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          borderLeft: `6px solid ${theme.accent}`,
          borderRadius: 12,
          padding: '20px 28px',
        }}
      >
        <div
          style={{
            fontSize: 22,
            lineHeight: 1.4,
            color: '#e2e8f0',
            minHeight: 64,
          }}
        >
          {words.slice(0, Math.max(4, visibleWordCount)).join(' ')}
        </div>
        <div
          style={{
            marginTop: 12,
            display: 'flex',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          {(tags || []).slice(0, 5).map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 14,
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: '#cbd5e1',
                padding: '4px 10px',
                borderRadius: 4,
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
