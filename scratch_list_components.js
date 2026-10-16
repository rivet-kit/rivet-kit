const fs = require('fs');
const path = require('path');

const typesDir = path.join(__dirname, 'packages/core/src/components');
const files = fs.readdirSync(typesDir).filter(f => f.endsWith('.types.ts') && f !== 'index.ts' && f !== 'display.types.ts' && f !== 'form.types.ts' && f !== 'navigation.types.ts' && f !== 'data.types.ts');
console.log('Total component type files in core:', files.length);
console.log(files);
