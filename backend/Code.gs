const SPREADSHEET_ID = '1WfniJGI89KRWdwE134g_WHXtTX-psXCW8ub20SlBoDA';
const TIMEZONE = 'Europe/Paris';

function doGet(e){ return route_('GET',e); }
function doPost(e){ return route_('POST',e); }

function route_(method,e){
  try{
    const path = (e?.pathInfo || e?.parameter?.path || '/config').trim();
    if(method==='GET'){
      if(path.endsWith('/config')||path==='/config') return config_();
      return json_({ok:false,error:'Route not found'});
    }
    if(method==='POST'){
      const body=e?.postData?.contents?JSON.parse(e.postData.contents):{};
      if(path.endsWith('/pertes')||path==='/pertes') return recordPerte_(body);
      if(path.endsWith('/mouvements')||path==='/mouvements') return recordMouvement_(body);
      return json_({ok:false,error:'Route not found'});
    }
  }catch(err){return json_({ok:false,error:String(err)});}
}

function config_(){
  const ss=SpreadsheetApp.openById(SPREADSHEET_ID);
  const kpis={pertes7j:0,valeurStock:0,recettes:0,alertes:0};
  return json_({ok:true,kpis});
}

function recordPerte_(data){
  const sh=SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Mouvements');
  sh.appendRow([new Date(),'PERTE',data.produit||'',data.quantite||0,data.unite||'',data.motif||'']);
  return json_({ok:true});
}

function recordMouvement_(data){
  const sh=SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Mouvements');
  sh.appendRow([new Date(),'MOUVEMENT',data.produit||'',data.quantite||0,data.unite||'',data.zone||'']);
  return json_({ok:true});
}

function json_(obj){return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);}
