import { GetSvg } from "@tranmere-web/lib/src/apiFunctions";
import { NextResponse } from "next/server";

export const revalidate = 7200;

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      kit: string;
      hair: string;
      body: string;
      features: string;
      hairColour: string;
      neckColour: string;
      background: string;
      highlights: string;
    }>;
  },
) {
  const data = await params;

  const start =
    '<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">';
  const background = `<g><title>background</title><rect fill="${data.background}" id="canvas_background" height="514" width="514" y="-1" x="-1"/></g>`;
  const end = "</svg>";
  let siteOrigin : string | null = new URL(request.url).origin;
  if(!siteOrigin.includes("localhost")) {
    siteOrigin = null
  }

  const [body, defs, hair, hairBg, features, kit, collar] = await Promise.all([
    GetSvg("body.svg", siteOrigin!),
    GetSvg("defs.svg", siteOrigin!),
    GetSvg(`hair/${data.hair}.svg`, siteOrigin!),
    GetSvg(`hair/bg/${data.hair}.svg`, siteOrigin!),
    GetSvg(`features/${data.features}.svg`, siteOrigin!),
    GetSvg(`kits/home/${data.kit}.svg`, siteOrigin!),
    GetSvg(`kits/home/collars/${data.kit}.svg`, siteOrigin!),
  ]);


  const armOpacity =
    data.kit.includes("gk") || data.kit.includes("suit") || data.kit === "2002"
      ? "0.0"
      : "1.0";

  let svg = `${start}${defs}${background}${hairBg}${kit}${body}${hair}${features}${collar}${end}`;

  svg = svg.replace(/#SKIN/g, `#${data.body}`);
  svg = svg.replace(/#HAIR/g, `#${data.hairColour}`);
  svg = svg.replace(/#NECK/g, `#${data.neckColour}`);
  svg = svg.replace(/#HIGHLIGHTS/g, `#${data.highlights}`);
  svg = svg.replace(/#ARMOPACITY/g, armOpacity);

  const response = new NextResponse(svg);
  response.headers.set("Content-Type", "image/svg+xml");
  response.headers.set(
    "Cache-Control",
    "public, max-age=2592000, s-maxage=2592000, immutable",
  );
  return response;
}
