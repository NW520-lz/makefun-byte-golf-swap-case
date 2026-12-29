let f=require('fs'),n=f.readdirSync('/input')[0],b=f.readFileSync('/input/'+n)
for(let j in b)if((b[j]|32)>96&(b[j]|32)<123)b[j]^=32
f.writeFileSync('/output/'+n.slice(0,-2)+'out',b)
