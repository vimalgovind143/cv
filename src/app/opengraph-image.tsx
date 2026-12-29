import { ImageResponse } from 'next/og';
import { RESUME_DATA } from '../data/resume-data';

export const dynamic = 'force-static';

export const alt = `${RESUME_DATA.name} - Enterprise .NET and ERP Engineer`;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

const paper = '#eaf1eb';
const ink = '#10241b';
const ink2 = '#42584c';
const rule = '#b3c8b9';
const margin = '#bf3a32';

const figureStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  borderTop: `2px solid ${rule}`,
  padding: '22px 0',
  fontSize: '40px',
} as const;

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        position: 'relative',
        display: 'flex',
        width: '100%',
        height: '100%',
        background: paper,
        color: ink,
        fontFamily: 'sans-serif',
      }}
    >
      {/* Satori has no double borders, so the margin rule is two lines. */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 860,
          width: 2,
          height: 630,
          background: margin,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 866,
          width: 2,
          height: 630,
          background: margin,
        }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: 868,
          padding: '72px 56px 72px 72px',
        }}
      >
        <div style={{ fontSize: '40px', marginBottom: '32px' }}>{RESUME_DATA.name}</div>
        <div style={{ fontSize: '62px', lineHeight: 1.08, letterSpacing: '-0.015em' }}>
          I design, build and modernize the ERP systems companies run on.
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          width: 332,
          padding: '72px 56px 72px 36px',
        }}
      >
        <div style={figureStyle}>18+ years</div>
        <div style={figureStyle}>{`${RESUME_DATA.projects.length} projects`}</div>
        <div style={{ ...figureStyle, color: ink2, fontSize: '26px' }}>cv.hellovg.win</div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
