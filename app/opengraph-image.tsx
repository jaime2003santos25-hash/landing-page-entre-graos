import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Entre Grãos, café especial e cozinha artesanal';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const image = await readFile(join(process.cwd(), 'public/images/cafe-hero.jpg'));
  const imageSource = `data:image/jpeg;base64,${image.toString('base64')}`;

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#3A2D24' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '52%', padding: '72px', color: '#F6F1EA' }}>
          <div style={{ marginBottom: '28px', color: '#D6A27D', fontSize: 17, letterSpacing: '3px' }}>
            CAFÉ DE ORIGEM
          </div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 72, lineHeight: 1.05 }}>
            Entre Grãos
          </div>
          <div style={{ marginTop: '22px', color: '#E7D7C6', fontSize: 25, lineHeight: 1.4 }}>
            Café especial e cozinha artesanal
          </div>
          <div style={{ marginTop: '46px', paddingTop: '18px', borderTop: '1px solid #8B6B55', color: '#D8C9B9', fontSize: 15 }}>
            Uma pausa boa faz parte do dia.
          </div>
        </div>
        <div style={{ display: 'flex', width: '48%', height: '100%' }}>
          <img src={imageSource} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
    ),
    size,
  );
}