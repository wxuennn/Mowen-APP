/* ---------- downloads ---------- */
function dlm(){return Promise.resolve({save:function(o){return new Promise(function(ok){var b=new Blob([o.data],{type:o.type||"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=o.filename||"download.txt";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);ok()})}})}
window.claude={use:function(n){return n=="user"?user():n=="db"?dbm():n=="room"?roomm():n=="downloads"?dlm():Promise.resolve(null)},
 signOut:function(){return init().then(function(fb){return fb.auth().signOut()})},isFirebase:true};
})();
