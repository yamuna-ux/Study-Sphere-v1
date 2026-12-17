// Optional actual raster-render test using a Node canvas implementation.
// Run: npm install --no-save @napi-rs/canvas && node tests/certificate-art.cjs [output-directory]
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const {createCanvas}=require("@napi-rs/canvas");
let source=fs.readFileSync(path.join(__dirname,"../app.js"),"utf8");
let start=source.indexOf("function certificateStyle("),end=source.indexOf("function downloadCertificate(",start);
const ctx=vm.createContext({atob,document:{createElement:()=>createCanvas(1,1)},fmtMin:m=>Math.floor(m/60)+"h "+(m%60?m%60+"m":"")});
vm.runInContext(source.slice(start,end),ctx);
const render=(a,name)=>{let cv=createCanvas(10,10);ctx.cv=cv;ctx.a=a;ctx.name=name;assert.equal(vm.runInContext("drawCertificate(cv,a,name)",ctx),true);assert.equal(cv.width,2400);assert.equal(cv.height,1600);return cv;};
const awards=[
{id:"daily:2026-12-18",title:"Daily Study Excellence",kind:"Daily target",period:"18 December 2026",plan:570,actual:570,pct:100,unlocked:true},
{id:"phase1",title:"Placement Preparation",kind:"Phase 1",period:"18 December 2026 – 10 January 2027",plan:13680,actual:13680,pct:100,unlocked:true},
{id:"phase2",title:"GATE Preparation",kind:"Phase 2",period:"11 January – 7 February 2027",plan:10080,actual:10080,pct:100,unlocked:true},
{id:"journey",title:"52-Day Study Journey",kind:"Grand achievement",period:"18 December 2026 – 7 February 2027",plan:23760,actual:23760,pct:100,unlocked:true}];
awards.forEach((a,i)=>{a.dayCount=[1,24,28,52][i];a.totals=["DSA with Java","Aptitude","GATE","Web Development"].map(name=>({name,planned:60,actual:60}));});
const output=process.argv[2];if(output)fs.mkdirSync(output,{recursive:true});
const sheet=createCanvas(1600,1068),c=sheet.getContext("2d");
awards.forEach((a,i)=>{let img=render({...a,unlocked:false,actual:0,pct:0},"Your Name");assert.ok(img.toBuffer("image/png").length>30000);assert.ok(render(a,"Your Name").toBuffer("image/png").length>30000);c.drawImage(img,(i%2)*800,Math.floor(i/2)*534,800,534);if(output)fs.writeFileSync(path.join(output,a.id.replace(":","-")+".png"),img.toBuffer("image/png"));});
const long=render({...awards[0],unlocked:false,actual:0,pct:0},"A Very Long Personal Name With Multiple Words For Layout Testing");
assert.ok(long.toBuffer("image/png").length>30000);
if(output){fs.writeFileSync(path.join(output,"collection.png"),sheet.toBuffer("image/png"));fs.writeFileSync(path.join(output,"long-name.png"),long.toBuffer("image/png"));}
for (const [phase,theme] of [[1,"JADE"],[2,"SAPPHIRE"],[3,"GOLD"],[4,"CORAL"],[5,"TEAL"]]){
 const a={...awards[1],id:"phase"+(phase+2),kind:"Phase "+phase,title:"Personal preparation "+phase};
 ctx.a=a;assert.equal(vm.runInContext("certificateStyle(a).name",ctx),theme);
 assert.ok(render(a,"Your Name").toBuffer("image/png").length>30000);
}
assert.ok(render({...awards[3],dayCount:1,title:"1-Day Study Journey"},"Your Name").toBuffer("image/png").length>30000);
console.log("PASS: extended phases and single-phase final certificate.");
console.log("PASS: all four 2400×1600 certificate designs, locked preview, and long name rendered as PNG.");

const custom=render({...awards[3],title:"Medical entrance journey",dayCount:6,plan:480,actual:480,period:"1 February 2028 – 6 February 2028",totals:[{name:"Biology",planned:180},{name:"Chemistry",planned:240}]}, "Personal learner");
if(output)fs.writeFileSync(path.join(output,"personal-plan.png"),custom.toBuffer("image/png"));
