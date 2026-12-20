const http = require('node:http');
const {randomBytes,timingSafeEqual} = require('node:crypto');
function createBridge(dispatch, list, port=47638) {
  let server, token;
  const authorized = req => {
    const actual=Buffer.from(req.headers.authorization||''), expected=Buffer.from('Bearer '+token);
    return !!token && actual.length===expected.length && timingSafeEqual(actual,expected);
  };
  return {
    async start(){
      if(server) return {token,port:server.address().port};
      token=randomBytes(32).toString('hex');
      server=http.createServer(async(req,res)=>{
        const send=(code,obj)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(obj));};
        if(req.socket.remoteAddress!=='127.0.0.1'||req.headers.origin||!authorized(req))return send(403,{ok:false});
        if(req.method==='GET'&&req.url==='/actions')return send(200,{ok:true,actions:list()});
        if(req.method!=='POST'||req.url!=='/action'||req.headers['content-type']!=='application/json')return send(404,{ok:false});
        let body='';try{for await(const chunk of req){body+=chunk;if(body.length>2048){return send(413,{ok:false});}}const {action}=JSON.parse(body);
        if(typeof action!=='string'||!list().some(a=>a.id===action))return send(400,{ok:false,error:'Action inconnue'});
        await dispatch(action);send(200,{ok:true});
        }catch(e){if(!res.headersSent)send(400,{ok:false,error:'Commande non exécutée'});}
      });
      server.requestTimeout=3000;
      try{await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve);});return {token,port:server.address().port};}
      catch(e){server=null;token=null;throw e;}
    },
    stop(){token=null;if(server){server.closeAllConnections();server.close();server=null;}}
  };
}
module.exports={createBridge};
