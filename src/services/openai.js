import { compressAndConvertToBase64 } from '../utils/imageUtils';

function getApiKey() {
  return import.meta.env.VITE_OPENAI_API_KEY;
}

function parseApiError(data) {
  if (!data?.error) return null;
  const msg = data.error.message || '';
  const code = data.error.code || '';
  if (
    code === 'insufficient_quota' ||
    msg.toLowerCase().includes('quota') ||
    msg.toLowerCase().includes('billing') ||
    msg.toLowerCase().includes('limit')
  ) {
    return 'Créditos esgotados. Solicite recarga à gestora.';
  }
  return 'Algo deu errado. Tente novamente.';
}

async function buildImageContent(files, mimeType = 'image/jpeg') {
  const results = [];
  for (const file of files) {
    const b64 = await compressAndConvertToBase64(file);
    results.push({
      type: 'input_image',
      image_url: `data:image/jpeg;base64,${b64}`,
    });
  }
  return results;
}

async function buildVisionContent(files) {
  const results = [];
  for (const file of files) {
    const b64 = await compressAndConvertToBase64(file);
    results.push({
      type: 'image_url',
      image_url: { url: `data:image/jpeg;base64,${b64}` },
    });
  }
  return results;
}

export async function generateCompositionImage(environmentFile, productFiles) {
  const apiKey = getApiKey();
  const imageContent = await buildImageContent([environmentFile, ...productFiles]);

  const body = {
    model: 'gpt-image-1',
    input: [
      {
        role: 'user',
        content: [
          ...imageContent,
          {
            type: 'input_text',
            text: `Você é especialista em decoração de interiores. Analise o ambiente da cliente e os produtos enviados. Gere uma imagem realista e harmoniosa mostrando esses produtos dispostos neste ambiente, mantendo proporções corretas e respeitando o estilo decorativo do espaço. O resultado deve parecer uma foto real de decoração.`,
          },
        ],
      },
    ],
  };

  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  const errMsg = parseApiError(data);
  if (errMsg) throw new Error(errMsg);
  if (!res.ok) throw new Error('Algo deu errado. Tente novamente.');

  const imageOutput = data.output?.find((o) => o.type === 'image_generation_call');
  if (!imageOutput?.result) throw new Error('Algo deu errado. Tente novamente.');

  return imageOutput.result;
}

export async function generateWhatsAppMessage(environmentFile, productFiles) {
  const apiKey = getApiKey();
  const visionContent = await buildVisionContent([environmentFile, ...productFiles]);

  const body = {
    model: 'gpt-4o',
    max_tokens: 500,
    messages: [
      {
        role: 'user',
        content: [
          ...visionContent,
          {
            type: 'text',
            text: `Você é consultora de decoração elegante e próxima. Analise o ambiente da cliente e os produtos da loja. Escreva mensagem curta para WhatsApp (máximo 5 linhas) como se fosse a vendedora enviando para a cliente: cumprimentar de forma calorosa, descrever brevemente a composição criada, destacar como os produtos valorizam o ambiente dela, perguntar se ela quer que separe os itens. Tom: próximo, elegante, sem exageros. Retornar apenas o texto da mensagem.`,
          },
        ],
      },
    ],
  };

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  const errMsg = parseApiError(data);
  if (errMsg) throw new Error(errMsg);
  if (!res.ok) throw new Error('Algo deu errado. Tente novamente.');

  return data.choices?.[0]?.message?.content || '';
}

export async function generateProductPhoto(productFile, style, description) {
  const apiKey = getApiKey();
  const b64 = await compressAndConvertToBase64(productFile);

  const descPart = description ? `\nConsiderar na geração: ${description}` : '';

  const promptSite = `Você é fotógrafo profissional de e-commerce. Analise o produto na imagem enviada. Gere uma foto profissional deste produto com fundo branco ou neutro suave, produto centralizado e em destaque, iluminação limpa e uniforme, sombra suave, estilo catálogo de loja premium. O produto deve ser o único elemento em destaque.${descPart}`;

  const promptInstagram = `Você é fotógrafo editorial de decoração de interiores. Analise o produto na imagem enviada. Gere uma foto com estética de revista de decoração: produto em ambiente decorado e harmonioso, composição elegante com elementos complementares, paleta de cores sofisticada, iluminação natural, estilo Pinterest/Instagram de alto engajamento. O produto deve estar em evidência na composição.${descPart}`;

  const body = {
    model: 'gpt-image-1',
    input: [
      {
        role: 'user',
        content: [
          {
            type: 'input_image',
            image_url: `data:image/jpeg;base64,${b64}`,
          },
          {
            type: 'input_text',
            text: style === 'site' ? promptSite : promptInstagram,
          },
        ],
      },
    ],
  };

  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  const errMsg = parseApiError(data);
  if (errMsg) throw new Error(errMsg);
  if (!res.ok) throw new Error('Algo deu errado. Tente novamente.');

  const imageOutput = data.output?.find((o) => o.type === 'image_generation_call');
  if (!imageOutput?.result) throw new Error('Algo deu errado. Tente novamente.');

  return imageOutput.result;
}
