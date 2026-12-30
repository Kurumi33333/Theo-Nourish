// Verify the installed modules against the compatibility matrix shipped WITH this SDK.
// This does not discover newer patches from Expo's online service.
const fs = require('node:fs');
const path = require('node:path');
const {createRequire} = require('node:module');
const app = createRequire(path.resolve('apps/mobile/package.json'));
const expoPath = app.resolve('expo/package.json');
const expo = createRequire(expoPath);
const cli = createRequire(expo.resolve('@expo/cli/package.json'));
const semver = cli('semver');
const matrix = JSON.parse(fs.readFileSync(path.join(path.dirname(expoPath),'bundledNativeModules.json'),'utf8'));
const dependencies = app('./package.json').dependencies;
let checks=0;
for(const [name, expected] of Object.entries(matrix)){
  if(!Object.hasOwn(dependencies,name)) continue;
  const actual = app(name+'/package.json').version;
  if(!semver.satisfies(actual,expected)) throw new Error(name+': '+actual+' not in '+expected);
  checks++;
}
if(checks===0) throw new Error('Empty Expo compatibility matrix');
console.log('Installed Expo SDK matrix: '+checks+' declared modules match');
