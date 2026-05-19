const fs = require('fs');
const path = require('path');

const routes = [
  '/extension',
  '/dashboard',
  '/tools/enhancer',
  '/tools/analyzer',
  '/tools/lab',
  '/tools/clinic',
  '/tools/generator',
  '/tools/compare',
  '/marketplace',
  '/forum',
  '/blog',
  '/profile',
  '/leaderboard',
  '/docs',
  '/learn',
  '/templates',
  '/use-cases',
  '/publish',
  '/feed',
  '/themes/amber',
  '/themes/aurelian',
  '/themes/obsidian',
];

const basePath = path.join(__dirname, 'src', 'app');

routes.forEach(route => {
  const dirPath = path.join(basePath, route);
  fs.mkdirSync(dirPath, { recursive: true });
  
  const componentName = route.split('/').filter(Boolean).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  const content = `export default function ${componentName}Page() {
  return (
    <div className="flex items-center justify-center min-h-screen pt-24">
      <h1 className="text-4xl font-headline font-bold text-primary">${componentName} Page</h1>
      <p className="text-on-surface-variant ml-4">Under construction...</p>
    </div>
  );
}`;
  
  fs.writeFileSync(path.join(dirPath, 'page.tsx'), content);
  console.log(`Created route: ${route}`);
});
