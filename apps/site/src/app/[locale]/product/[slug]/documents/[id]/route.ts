import { getModelDocumentResponse } from '@site/product/feature';

type DocumentRouteContext = { params: Promise<{ locale: string; slug: string; id: string }> };

export async function GET(_request: Request, { params }: DocumentRouteContext): Promise<Response> {
  const { locale, slug, id } = await params;
  return getModelDocumentResponse(locale, slug, id);
}
