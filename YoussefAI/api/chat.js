export default async function handler(req,res){
const {message}=req.body;
const url=`https://ar.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(message)}`;
try{
const r=await fetch(url);
const d=await r.json();
res.status(200).json({reply:d.extract || 'ملقتش نتيجة'});
}catch{
res.status(200).json({reply:'حصل خطأ في البحث'});
}
}
