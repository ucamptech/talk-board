// Builds the GitHub Pages copy: same page, script converted for older Safari.
const fs=require('fs'),babel=require('@babel/core');
const [src,out]=process.argv.slice(2);
let s=fs.readFileSync(src,'utf8');
const head=`<link rel="manifest" href="manifest.json">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Talk board">
<meta name="theme-color" content="#1747c9">
<link rel="apple-touch-icon" href="icon-180.png">
`;
s=s.replace('<link rel="preconnect"',head+'<link rel="preconnect"');
const i=s.lastIndexOf('<script>\n'),j=s.lastIndexOf('</script>');
const code=s.slice(i+9,j);
const res=babel.transformSync(code,{babelrc:false,configFile:false,compact:false,comments:true,
  presets:[[require.resolve('@babel/preset-env'),{targets:{ios:'7'},loose:true,modules:false}]],
  assumptions:{iterableIsArray:false}});
s=s.slice(0,i+9)+res.code+'\n'+s.slice(j);
fs.writeFileSync(out,s);
fs.writeFileSync('/tmp/built-main.js',res.code);
console.log('built',out,res.code.length,'bytes of script');
