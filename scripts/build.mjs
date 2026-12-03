import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const root = process.cwd();
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });

await esbuild.build({
  entryPoints: [path.join(root, 'src/main.tsx')],
  outdir: path.join(dist, 'assets'),
  entryNames: '[name]',
  bundle: true,
  minify: true,
  sourcemap: false,
  target: ['es2020'],
  loader: {
    '.jpeg': 'file',
    '.jpg': 'file',
    '.png': 'file',
  },
});

fs.copyFileSync(path.join(root, 'public/logo.jpeg'), path.join(dist, 'logo.jpeg'));

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#191919" />
    <meta name="description" content="The Orbit Computer Academy - practical IT and professional training courses." />
    <title>The Orbit Computer Academy</title>
    <link rel="stylesheet" href="/assets/main.css" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/assets/main.js"></script>
  </body>
</html>
`;

fs.writeFileSync(path.join(dist, 'index.html'), html);
