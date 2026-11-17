/* Abyssal asset packages: PNG atlases + editable source + Godot 4 resources. No dependencies. */
(()=>{'use strict';
const encoder=new TextEncoder();
function id(value){let v=String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9_-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,64);if(!v)return 'asset-new';if(!/^[a-z]/.test(v))v='asset-'+v;return v.slice(0,64)}
const crcTable=Uint32Array.from({length:256},(_,n)=>{let v=n;for(let k=0;k<8;k++)v=v&1?0xedb88320^(v>>>1):v>>>1;return v>>>0});
function crc32(bytes){let v=0xffffffff;for(const b of bytes)v=crcTable[(v^b)&255]^(v>>>8);return (v^0xffffffff)>>>0}
async function bytes(value){if(value instanceof Uint8Array)return value;if(value instanceof Blob)return new Uint8Array(await value.arrayBuffer());return encoder.encode(typeof value==='string'?value:JSON.stringify(value,null,2))}
function u16(d,o,n){d.setUint16(o,n,true)}function u32(d,o,n){d.setUint32(o,n>>>0,true)}
async function zip(files){const chunks=[],central=[];let offset=0;const names=new Set();for(const file of files){if(!/^[a-zA-Z0-9_./-]+$/.test(file.name)||file.name.includes('..')||file.name.startsWith('/')||names.has(file.name))throw Error('Ungültiger oder doppelter Paketpfad.');names.add(file.name);const body=await bytes(file.data),name=encoder.encode(file.name),crc=crc32(body),header=new Uint8Array(30+name.length),d=new DataView(header.buffer);u32(d,0,0x04034b50);u16(d,4,20);u16(d,6,0x800);u16(d,8,0);u16(d,12,0x21);u32(d,14,crc);u32(d,18,body.length);u32(d,22,body.length);u16(d,26,name.length);header.set(name,30);chunks.push(header,body);const c=new Uint8Array(46+name.length),cd=new DataView(c.buffer);u32(cd,0,0x02014b50);u16(cd,4,20);u16(cd,6,20);u16(cd,8,0x800);u16(cd,14,0x21);u32(cd,16,crc);u32(cd,20,body.length);u32(cd,24,body.length);u16(cd,28,name.length);u32(cd,42,offset);c.set(name,46);central.push(c);offset+=header.length+body.length}const size=central.reduce((n,b)=>n+b.length,0),end=new Uint8Array(22),ed=new DataView(end.buffer);u32(ed,0,0x06054b50);u16(ed,8,files.length);u16(ed,10,files.length);u32(ed,12,size);u32(ed,16,offset);return new Blob([...chunks,...central,end],{type:'application/zip'})}
function png(canvas){return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('PNG konnte nicht erstellt werden.')),'image/png'))}
async function sha(data){if(!globalThis.crypto?.subtle)return null;const digest=await crypto.subtle.digest('SHA-256',data);return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('')}
function spriteFrames(assetId,animations){const ext=animations.map((a,i)=>`[ext_resource type="Texture2D" path="res://assets/editor_exports/${assetId}/${a.file}" id="${i+1}"]`),sub=[],entries=[];let count=0;for(let j=0;j<animations.length;j++){const a=animations[j],frames=[];for(let k=0;k<a.frames;k++){const subid='Atlas_'+count++;sub.push(`[sub_resource type="AtlasTexture" id="${subid}"]\natlas = ExtResource("${j+1}")\nregion = Rect2(${k*a.width}, 0, ${a.width}, ${a.height})\nfilter_clip = true`);frames.push(`{\n"duration": 1.0,\n"texture": SubResource("${subid}")\n}`)}entries.push(`{\n"frames": [${frames.join(', ')}],\n"loop": ${a.loop?'true':'false'},\n"name": &"${a.name}",\n"speed": ${a.frames/a.duration}\n}`)}return `[gd_resource type="SpriteFrames" load_steps=${ext.length+sub.length+1} format=3]\n\n${ext.join('\n')}\n\n${sub.join('\n\n')}\n\n[resource]\nanimations = [${entries.join(',\n')}]\n`}
const runtime=`extends Node2D
## Standalone 2D asset exported by the Abyssal Wiki. Gameplay binding is explicit.
@onready var visual: AnimatedSprite2D = $Visual
var asset_manifest: Dictionary = {}
var content_definition: Dictionary = {}
var health_phase: StringName = &"idle"

func _ready() -> void:
\tvar folder: String = get_script().resource_path.get_base_dir()
\tvar parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(folder + "/manifest.json"))
\tif parsed is Dictionary:
\t\tasset_manifest = parsed
\tif FileAccess.file_exists(folder + "/content.json"):
\t\tvar content: Variant = JSON.parse_string(FileAccess.get_file_as_string(folder + "/content.json"))
\t\tif content is Dictionary:
\t\t\tcontent_definition = content
\tvisual.animation_finished.connect(_on_phase_finished)
\tplay_phase(StringName(asset_manifest.get("default_animation", "idle")))

func play_phase(phase: StringName) -> bool:
\tif not visual.sprite_frames.has_animation(phase):
\t\treturn false
\tvar info: Dictionary = asset_manifest.get("animations", {}).get(String(phase), {})
\tvar frame_size: Array = info.get("frame_size", [64, 64])
\tvar pivot: Array = info.get("pivot_px", [float(frame_size[0]) * 0.5, float(frame_size[1]) * 0.5])
\tvisual.offset = Vector2(float(frame_size[0]) * 0.5 - float(pivot[0]), float(frame_size[1]) * 0.5 - float(pivot[1]))
\tvisual.visible = bool(info.get("enabled", true))
\tvisual.play(phase)
\treturn visual.visible

## Call from the game with server-confirmed HP; this only changes visuals.
func set_health(current: float, maximum: float) -> bool:
\tif maximum <= 0.0:
\t\treturn false
\tvar ratio: float = clampf(current / maximum * 100.0, 0.0, 100.0)
\tvar thresholds: Dictionary = content_definition.get("effects", {}).get("hp_thresholds", {})
\thealth_phase = &"idle"
\tif ratio <= 0.0:
\t\thealth_phase = &"destroyed"
\telif ratio <= float(thresholds.get("critical_percent", 25.0)):
\t\thealth_phase = &"critical"
\telif ratio <= float(thresholds.get("damage_percent", 60.0)):
\t\thealth_phase = &"damage"
\tif not visual.sprite_frames.has_animation(health_phase):
\t\tif health_phase == &"critical" and visual.sprite_frames.has_animation(&"damage"):
\t\t\thealth_phase = &"damage"
\t\telse:
\t\t\thealth_phase = &"idle"
\tif visual.animation == health_phase:
\t\treturn true
\treturn play_phase(health_phase)

func show_event(event: StringName) -> bool:
\tif not event in [&"attack", &"damage", &"heal", &"repair", &"shield", &"item", &"destroyed"]:
\t\treturn false
\treturn play_phase(event)

func _on_phase_finished() -> void:
\tif visual.animation != &"destroyed":
\t\tplay_phase(health_phase)

func get_icon() -> Texture2D:
\tvar path: String = get_script().resource_path.get_base_dir() + "/icon.png"
\treturn load(path) as Texture2D

func get_content_definition() -> Dictionary:
\treturn content_definition.duplicate(true)

func get_asset_id() -> String:
\treturn String(asset_manifest.get("id", ""))
`;
async function build(options){const assetId=id(options.id||options.name),folder='assets/editor_exports/'+assetId+'/',files=[],animations=[],inventory={};if(!Array.isArray(options.animations)||!options.animations.length)throw Error('Keine Animationen für das Paket vorhanden.');for(const source of options.animations){if(!/^[a-z][a-z0-9_]*$/.test(source.name)||animations.some(a=>a.name===source.name))throw Error('Ungültiger oder doppelter Animationsname.');if(source.frames<1||source.frames>64||source.duration<=0||source.canvas.width!==source.width*source.frames||source.canvas.height!==source.height)throw Error('Spritebogen-Abmessungen passen nicht zu den Animationsdaten.');const file=source.name+'.png',data=await bytes(await png(source.canvas)),a={name:source.name,file,frames:source.frames,width:source.width,height:source.height,duration:source.duration,loop:!!source.loop,pivot:source.pivot||[source.width*.5,source.height*.5],enabled:source.enabled!==false};animations.push(a);files.push({name:folder+file,data});inventory[file]={bytes:data.length,sha256:await sha(data)}}const icon=await bytes(await png(options.icon));files.push({name:folder+'icon.png',data:icon});inventory['icon.png']={bytes:icon.length,sha256:await sha(icon)};
const manifest={schema:'abyssal.game-asset',version:1,id:assetId,name:options.name,type:options.type,engine:'Godot 4',project:'Abyssal-Dominion-Beta/rebuild/m3052',resource_root:'res://'+folder,scene:'asset.tscn',icon:'icon.png',default_animation:animations.some(a=>a.name==='idle')?'idle':animations[0].name,animations:Object.fromEntries(animations.map(a=>[a.name,{file:a.file,frames:a.frames,frame_size:[a.width,a.height],fps:a.frames/a.duration,duration_seconds:a.duration,loop:a.loop,pivot_px:a.pivot,enabled:a.enabled}])),source:'editor.json',files:inventory,display:options.display||{},integration:{ready_as_godot_resource:true,gameplay_assignment_required:true,native_3d:false,...options.integration},notes:options.notes||[]};
const first=animations[0],logicalWidth=Number(options.display?.logical_width)||first.width,sceneScale=logicalWidth/first.width;
let collisionResource='',collisionNodes='',extraSteps=0;const collision=options.content?.collision;if(collision?.shape==='circle'&&Number.isFinite(collision.radius)&&collision.radius>0){extraSteps=1;collisionResource=`[sub_resource type="CircleShape2D" id="HitShape"]\nradius = ${collision.radius/sceneScale}\n\n`;collisionNodes=`\n[node name="HitArea" type="Area2D" parent="."]\ncollision_layer = 0\ncollision_mask = 0\nmonitoring = false\nmonitorable = false\ninput_pickable = false\n\n[node name="CollisionShape2D" type="CollisionShape2D" parent="HitArea"]\nshape = SubResource("HitShape")\ndisabled = true\n`}else if(collision?.shape==='polygon'&&Array.isArray(collision.points)&&collision.points.length>=3&&collision.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))){collisionNodes=`\n[node name="HitArea" type="Area2D" parent="."]\ncollision_layer = 0\ncollision_mask = 0\nmonitoring = false\nmonitorable = false\ninput_pickable = false\n\n[node name="CollisionPolygon2D" type="CollisionPolygon2D" parent="HitArea"]\npolygon = PackedVector2Array(${collision.points.flatMap(p=>p.map(v=>v/sceneScale)).join(', ')})\ndisabled = true\n`}
const scene=`[gd_scene load_steps=${3+extraSteps} format=3]\n\n[ext_resource type="Script" path="res://${folder}asset.gd" id="1"]\n[ext_resource type="SpriteFrames" path="res://${folder}frames.tres" id="2"]\n\n${collisionResource}[node name="EditorAsset" type="Node2D"]\nscale = Vector2(${sceneScale}, ${sceneScale})\nscript = ExtResource("1")\nmetadata/asset_id = "${assetId}"\nmetadata/asset_type = "${options.type}"\n\n[node name="Visual" type="AnimatedSprite2D" parent="."]\nsprite_frames = ExtResource("2")\nanimation = &"${manifest.default_animation}"\ntexture_filter = 2\n${collisionNodes}`;
const readme=`ABYSSAL DOMINION – SPIELASSET ${assetId}\n\n1. ZIP entpacken und den Ordner assets/ in das aktive Godot-Projekt rebuild/m3052/ kopieren.\n2. Godot öffnen und den automatischen PNG-Import abwarten.\n3. res://${folder}asset.tscn öffnen oder in eine Szene ziehen.\n4. icon.png als Texture2D für Inventar-/Item-Icons verwenden.\n5. Bei Munition play_phase(&"projectile"), play_phase(&"trail"), play_phase(&"impact") usw. aufrufen.\n\nWelteffekte: set_health(aktuelle_hp, maximale_hp) wählt vorhandene HP-Zustände; show_event(&"attack"), show_event(&"heal"), show_event(&"shield") usw. lösen vorhandene Ereignisse aus. vfx_* sind zusätzliche transparente Effektbögen und werden alternativ zur zusammengesetzten Phase benutzt, nicht doppelt darübergelegt. Schadens-/Heilzahlen im Spritebogen sind vorgerenderte Vorschautexte; dynamische Spielzahlen müssen vom Client gerendert werden.\n\nmanifest.json enthält Größen, Pivot, FPS, Phasen, Asset-ID und Prüfsummen. editor.json kann in den Wiki-Editor zurückimportiert werden.\n\nDas Paket enthält keine Vorschau-Schiffe und keinen Meerhintergrund. Gewählte Schatten, Seltenheitsrahmen und VFX sind Teil des Assets.\nDie konkrete Zuordnung zu Item, Loot-Tabelle, Event oder Waffe bleibt ein eigener Integrationsschritt. Der Export lädt nichts auf einen Spielserver hoch und ändert keine Spielwerte.\nSchiffspakete enthalten eine 2D-Einzelansicht. Für fahrbare Spieler-Schiffe fehlen weitere Richtungsansichten; es wird kein 3D-Modell erzeugt.\n`;
if(options.content){manifest.content_file='content.json';files.push({name:folder+'content.json',data:options.content})}
files.push({name:folder+'manifest.json',data:manifest},{name:folder+'editor.json',data:options.editorRecord},{name:folder+'frames.tres',data:spriteFrames(assetId,animations)},{name:folder+'asset.tscn',data:scene},{name:folder+'asset.gd',data:runtime},{name:folder+'README.txt',data:readme});return {rawFiles:files,blob:options.rawOnly?null:await zip(files),manifest,files:files.map(f=>f.name),filename:assetId+'-godot.zip'}}
globalThis.AbyssalGamePack={id,build,zip,png,crc32};
})();
