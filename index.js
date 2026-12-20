
function clean(text){return String(text).replace(/<think>[\s\S]*?<\/think>/gi,"").trim();}
function extract(text){const t=clean(text);const s=t.search(/[{\[]/);if(s<0)throw new Error("no JSON found");
 for(let e=t.length;e>s;e--){try{return JSON.parse(t.slice(s,e));}catch{}}throw new Error("invalid JSON");}
module.exports={clean,extract};
