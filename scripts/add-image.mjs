// Prepara uma captura real para o site: converte para WebP quando isso reduz o peso, sem redimensionar
// além do limite de largura, e imprime o trecho para declarar a imagem em src/data.
//
// Uso: npm run image -- <arquivo.png> <projects|clients>/<slug>/<nome>
// Ex.:  npm run image -- ~/capturas/eifreela/01-overview.png projects/eifreela/01-overview
//
// O original não é alterado nem copiado para o repositório; guarde-o fora de public/.
import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MAX_WIDTH = 2400; // suficiente para telas 2x na largura máxima da galeria (~58rem)
const [input, target] = process.argv.slice(2);

if (!input || !target || !/^(projects|clients)\/[a-z0-9-]+\/[a-z0-9-]+$/.test(target)) {
  console.error("Uso: npm run image -- <arquivo.png> <projects|clients>/<slug>/<nome-em-minusculas>");
  process.exit(1);
}

const source = sharp(input, { failOn: "error" }).rotate(); // aplica orientação EXIF; metadados são descartados
const meta = await source.metadata();
const resized = meta.width > MAX_WIDTH ? source.resize({ width: MAX_WIDTH }) : source;

// WebP quase sem perdas preserva texto de interface; PNG otimizado é o fallback.
const webp = await resized.clone().webp({ quality: 90, nearLossless: true, effort: 6 }).toBuffer({ resolveWithObject: true });
const png = await resized.clone().png({ compressionLevel: 9, palette: false }).toBuffer({ resolveWithObject: true });
const best = webp.data.length <= png.data.length ? { ...webp, ext: "webp" } : { ...png, ext: "png" };

const dir = path.join("public", path.dirname(target));
await mkdir(dir, { recursive: true });
const file = path.join(dir, `${path.basename(target)}.${best.ext}`);
await writeFile(file, best.data);

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
const original = (await stat(input)).size;
console.log(`${file}  ${best.info.width}×${best.info.height}  ${kb(original)} → ${kb(best.data.length)}`);
// PNGs já otimizados (paleta indexada, por exemplo) podem ficar maiores ao serem recodificados.
if (best.data.length > original && meta.width <= MAX_WIDTH) {
  console.warn(`Atenção: o resultado ficou maior que o original (${kb(original)}). Se o original não tiver metadados nem dados pessoais, prefira usá-lo.`);
}
console.log(`
{
  src: "/${target}.${best.ext}",
  width: ${best.info.width},
  height: ${best.info.height},
  alt: { pt: "", en: "" },
  // caption: { pt: "", en: "" },
},`);
