import{readdirSync as r,readFileSync as d,writeFileSync as w}from"node:fs"
let q=r("/input")[0]
w("/output/"+q.slice(0,-3)+".out",d("/input/"+q,"utf8").replace(/([^\n])([^\n])/gu,"$2$1"))