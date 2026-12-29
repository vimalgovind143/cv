import { ImageResponse } from 'next/og';
import { RESUME_DATA } from '../data/resume-data';

export const dynamic = 'force-static';

export const alt = `${RESUME_DATA.name} - Enterprise .NET and ERP Engineer`;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        background: '#0d1117',
        color: '#e8edf3',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'sans-serif',
        padding: '72px',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          border: '2px solid #27313d',
          borderRadius: '24px',
          padding: '56px',
          background: '#111820',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <div
            style={{
              width: '76px',
              height: '76px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #70e38f',
              borderRadius: '16px',
              color: '#70e38f',
              fontSize: '32px',
              fontWeight: 700,
            }}
          >
            {RESUME_DATA.initials}
          </div>
          <div style={{ color: '#70e38f', fontSize: '24px' }}>cv.hellovg.win</div>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
            maxWidth: '980px',
          }}
        >
          <div style={{ fontSize: '60px', fontWeight: 700, lineHeight: 1.08 }}>
            {RESUME_DATA.name}
          </div>
          <div style={{ color: '#aab5c2', fontSize: '30px', lineHeight: 1.35 }}>
            Enterprise .NET &amp; ERP engineer focused on modernization, SQL Server, and reliable
            operations.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '28px',
            color: '#77ddeb',
            fontSize: '21px',
          }}
        >
          <div>.NET Core</div>
          <div>SQL Server</div>
          <div>ERP systems</div>
          <div>Azure AI</div>
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
