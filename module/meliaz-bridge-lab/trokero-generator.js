// LAB Trokeros v06 — generador integrado en modo preparación. No crea Actors ni stock.
export const categorias = ['Provisiones','Avíos','Enseres y conjuntos','Armas y Defensas'];
export function generar({territorio, encuentroId, objetivo=null, autorizado=false, repertorios, cache, d4}) {
  if (objetivo) return {modo:'objetivo', objetivo};
  if (!autorizado) return {modo:'sin_encuentro'};
  if (!encuentroId || !territorio) throw Error('Falta identidad del encuentro o territorio');
  const key=JSON.stringify([territorio,encuentroId]);
  if (cache.has(key)) return structuredClone(cache.get(key));
  const p=repertorios.repertorios.find(x=>x.territorio===territorio);
  if (!p) throw Error('Territorio sin repertorio');
  const tirar=()=>{const n=d4();if(!Number.isInteger(n)||n<1||n>4)throw Error('d4 inválido');return n;};
  const tipo=tirar(); const pesoTrokero=tirar()<=2?2:3; // 50/50 sigue candidato, no canon.
  const especialidad=categorias[tipo-1];
  const lotes=categorias.map(c=>{
    const opciones=p.repertorio.filter(x=>x.categoria===c);
    const eleccion=tirar();
    const fila=opciones.find(x=>x.d4===eleccion);
    if(!fila) throw Error('Matriz incompleta');
    return lotePendiente(fila);
  });
  const opciones=p.repertorio.filter(x=>x.categoria===especialidad && !lotes.some(l=>l.bien===x.bien));
  if(opciones.length!==3) throw Error('Opciones de especialidad no inequívocas');
  let extra; for(let i=0;i<32;i++){const n=tirar();if(n<=3){extra=opciones[n-1];break;}}
  if(!extra) throw Error('No se pudo seleccionar lote adicional');
  lotes.push(lotePendiente(extra));
  const out={modo:'generado',territorio,encuentroId,tipo,especialidad,pesoTrokero,
    lotes,pesoNegociacion:null,actor_uuid:null,estado:'CANDIDATO_NO_INSTALAR',
    stockEstado:'PENDIENTE_COTEJO',cantidadTotal:null,transferencia_habilitada:false};
  cache.set(key,structuredClone(out)); return out;
}
function lotePendiente(row){
  return {...row,cantidad_stock:null,cantidad_estado:'DESCONOCIDA_NO_INFERIR',
    stock_habilitado:false,transferencia_habilitada:false,estado_stock:'PENDIENTE_COTEJO'};
}
// Una cantidad sólo se resuelve con un registro de existencias autorizado.
export function resolverStock(lote,{quantity,unit,sourceVerified=false,stockAuthorized=false}={}){
  if(!sourceVerified || !stockAuthorized) throw Error('Falta cotejo de origen o autorización de stock');
  if(!Number.isInteger(quantity) || quantity<1) throw Error('Cantidad explícita inválida');
  if(!unit || unit==='Pendiente') throw Error('Unidad comercial pendiente');
  return {...lote,cantidad_stock:quantity,unidad_comercial:unit,
    cantidad_estado:'AUTORIZADA_POR_FUENTE',stock_habilitado:true,transferencia_habilitada:false,estado_stock:'EXISTENCIA_VERIFICADA; VALOR/UUID/RESTRICCIONES AÚN POR COTEJAR'};
}
