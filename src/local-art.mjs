import {Assets,Sprite} from 'pixi.js';
export const artFiles={desk:'desk_monitor',sofa:'sofa',printer:'printer',filing:'filing_cabinet',reception:'desk',command:'desk_monitor'};
export async function addLocalArt(container,objects,tile=32){
 const loaded=[];
 for(const o of objects){const name=artFiles[o.type];if(!name)continue;
 try{const texture=await Assets.load('/private-art/rubber/objects/'+name+'.png');texture.source.scaleMode='nearest';const sprite=new Sprite(texture);const scale=Math.max(1,Math.floor(Math.min(o.w*tile/texture.width,o.h*tile/texture.height)));sprite.scale.set(scale);sprite.position.set(o.x*tile+Math.floor((o.w*tile-sprite.width)/2),o.y*tile+o.h*tile-sprite.height);container.addChild(sprite);loaded.push(o.id);}catch(e){console.warn('Local artwork unavailable',name,e);}}
 return loaded;
}
