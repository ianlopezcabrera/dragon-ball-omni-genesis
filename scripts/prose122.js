(()=>{'use strict';
function cleanProse(s){
 if(typeof s!=='string')return s;
 return s.replace(/calidad de vida/gi,'QoL').replace(/https?:\/\/[^\s<>"']+|&(?:#[0-9]+|#x[0-9a-f]+|[a-z][a-z0-9]*);|[ \t]*;[ \t]*/gi,(m,offset,source)=>{
  if(!m.includes(';')||/^https?:|^&/i.test(m))return m;
  const next=source.slice(offset+m.length);return !next||/^\s*[.!?,:]/.test(next)?'':/^[A-ZÁÉÍÓÚÜÑ]/.test(next)?'. ':', ';
 });
}
const skip='script,style,pre,code,kbd,samp,textarea,input,[contenteditable=true],.mono,[data-raw],.image-view130';
function normalize(node){const parent=node.parentElement;if(!parent||parent.closest(skip))return;const old=node.nodeValue;if(typeof old!=='string'||(!old.includes(';')&&!/calidad de vida/i.test(old)))return;const next=cleanProse(old);if(next!==old)node.nodeValue=next;}
function scan(root){if(root.nodeType===3){normalize(root);return;}if(root.nodeType!==1||root.closest(skip))return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode())normalize(walker.currentNode);}
const observer=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')normalize(r.target);else for(const node of r.addedNodes)scan(node);}});
function start(){if(!document.body)return;scan(document.body);observer.observe(document.body,{childList:true,subtree:true,characterData:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
