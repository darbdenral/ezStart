const fs = require('fs');
const path = require('path');
const { execSync, spawn } = require('child_process');

const srcDir = path.join(__dirname, 'src');
const distDir = path.join(__dirname, 'dist');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function copyFile(src, dest) {
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied: ${path.relative(__dirname, src)} -> ${path.relative(__dirname, dest)}`);
  } else {
    console.warn(`Warning: Source file not found: ${src}`);
  }
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  const files = fs.readdirSync(src);
  for (const file of files) {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
  console.log(`Copied directory: ${path.relative(__dirname, src)} -> ${path.relative(__dirname, dest)}`);
}

function processHtml() {
  const htmlPath = path.join(__dirname, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    console.error('Error: index.html not found!');
    return;
  }

  let htmlContent = fs.readFileSync(htmlPath, 'utf8');

  // Remove the Babel standalone compiler script tag
  htmlContent = htmlContent.replace(/<script src="vendor\/babel\.min\.js"><\/script>\r?\n?/g, '');

  // Convert JSX script tags to standard JS script tags
  // Match format like: <script type="text/babel" src="icons.jsx"></script>
  // and convert to: <script src="icons.js"></script>
  htmlContent = htmlContent.replace(
    /<script type="text\/babel" src="([^"]+)\.jsx"><\/script>/g,
    '<script src="$1.js"></script>'
  );

  fs.writeFileSync(path.join(distDir, 'index.html'), htmlContent, 'utf8');
  console.log('Processed and copied index.html to dist/index.html');
}

function build() {
  console.log('Starting build...');
  ensureDir(distDir);

  // 1. Compile JSX to JS using Babel CLI
  console.log('Compiling JSX files with Babel...');
  try {
    execSync('npx babel src --out-dir dist --presets=@babel/preset-react', { stdio: 'inherit' });
    console.log('JSX compilation completed.');
  } catch (error) {
    console.error('Babel compilation failed:', error.message);
    process.exit(1);
  }

  // 2. Process and copy HTML
  processHtml();

  // 3. Copy CSS, manifest.json
  copyFile(path.join(__dirname, 'styles.css'), path.join(distDir, 'styles.css'));
  copyFile(path.join(__dirname, 'manifest.json'), path.join(distDir, 'manifest.json'));

  // 4. Copy vendor libraries (excluding babel.min.js)
  ensureDir(path.join(distDir, 'vendor'));
  copyFile(path.join(__dirname, 'vendor', 'react.production.min.js'), path.join(distDir, 'vendor', 'react.production.min.js'));
  copyFile(path.join(__dirname, 'vendor', 'react-dom.production.min.js'), path.join(distDir, 'vendor', 'react-dom.production.min.js'));
  copyFile(path.join(__dirname, 'vendor', 'qrcode-generator.min.js'), path.join(distDir, 'vendor', 'qrcode-generator.min.js'));

  // 5. Copy license files
  copyFile(path.join(__dirname, 'LICENSE'), path.join(distDir, 'LICENSE'));
  copyFile(path.join(__dirname, 'THIRD-PARTY-NOTICES.md'), path.join(distDir, 'THIRD-PARTY-NOTICES.md'));

  // 6. Copy icons directory
  copyDir(path.join(__dirname, 'icons'), path.join(distDir, 'icons'));

  console.log('Build finished successfully! You can load "dist" as an unpacked extension in Chrome.');
}

// Check for watch flag
const isWatch = process.argv.includes('--watch') || process.argv.includes('-w');

if (isWatch) {
  // First run a full build
  build();
  
  console.log('\nWatching for changes in src/ and other assets...\n');
  
  // Watch index.html, styles.css, manifest.json
  fs.watch(path.join(__dirname, 'index.html'), () => {
    console.log('index.html changed. Re-processing...');
    processHtml();
  });
  
  fs.watch(path.join(__dirname, 'styles.css'), () => {
    console.log('styles.css changed. Re-copying...');
    copyFile(path.join(__dirname, 'styles.css'), path.join(distDir, 'styles.css'));
  });

  fs.watch(path.join(__dirname, 'manifest.json'), () => {
    console.log('manifest.json changed. Re-copying...');
    copyFile(path.join(__dirname, 'manifest.json'), path.join(distDir, 'manifest.json'));
  });

  // Start Babel compiler in watch mode
  const babelWatch = spawn('npx', ['babel', 'src', '--out-dir', 'dist', '--presets=@babel/preset-react', '--watch'], {
    shell: true,
    stdio: 'inherit'
  });

  babelWatch.on('close', (code) => {
    console.log(`Babel watch process exited with code ${code}`);
  });
} else {
  build();
}
