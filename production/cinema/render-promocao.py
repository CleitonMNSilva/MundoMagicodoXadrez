import bpy, math, random, os
from mathutils import Vector
from math import sin,cos,pi
OUT=os.environ.get('MMX_CINEMA_OUTPUT','/tmp/mmx-cinema')
os.makedirs(os.path.join(OUT,'frames'),exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.samples=10; sc.cycles.use_denoising=False; sc.cycles.max_bounces=3; sc.cycles.diffuse_bounces=2; sc.cycles.glossy_bounces=2
sc.render.resolution_x=576; sc.render.resolution_y=324; sc.render.resolution_percentage=100
sc.render.fps=8; sc.frame_start=1; sc.frame_end=56
sc.render.image_settings.file_format='PNG'
sc.render.film_transparent=False
sc.world=bpy.data.worlds.new('Twilight'); sc.world.use_nodes=True
sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.012,.027,.055,1);sc.world.node_tree.nodes['Background'].inputs[1].default_value=.3
sc.view_settings.view_transform='AgX'
# Materials and finishes

def mat(name,color,metal=0,rough=.4,emit=None):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 if emit:p.inputs['Emission Color'].default_value=(*emit[0],1);p.inputs['Emission Strength'].default_value=emit[1]
 return m
ivory=mat('Ivory porcelain',(.83,.68,.46),.25,.25); dark=mat('Obsidian',(.025,.075,.11),.5,.25);gold=mat('Brass',(.75,.36,.075),.86,.24)
cream=mat('Stone cream',(.39,.34,.24),.3,.38);black=mat('Jade slate',(.045,.09,.10),.45,.37);edge=mat('Board edge',(.045,.032,.027),.3,.34)
stone=mat('Sandstone pillars',(.075,.10,.14),.28,.46);blueglow=mat('Turquoise light',(.05,.45,.65),.2,.25,((.05,.65,1),3));spark=mat('Warm magic',(.9,.45,.07),.1,.25,((1,.43,.08),5))

def apply(obj,m):obj.data.materials.append(m);return obj

def cube(name,loc,scale,m,bev=.045):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);apply(o,m)
 if bev:
  b=o.modifiers.new('Rounded edges','BEVEL');b.width=bev;b.segments=3;o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o

def lathe(name,points,m,parent=None,n=48):
 vs=[(r*cos(2*pi*i/n),r*sin(2*pi*i/n),z) for r,z in points for i in range(n)]; faces=[]
 for a in range(len(points)-1):
  for i in range(n):j=(i+1)%n;faces.append((a*n+i,a*n+j,(a+1)*n+j,(a+1)*n+i))
 faces+=[tuple(range(n-1,-1,-1)),tuple((len(points)-1)*n+i for i in range(n))]
 me=bpy.data.meshes.new(name);me.from_pydata(vs,[],faces);me.update();o=bpy.data.objects.new(name,me);sc.collection.objects.link(o);o.parent=parent;apply(o,m)
 for p in me.polygons:p.use_smooth=True
 return o

def sphere(name,loc,r,m,parent=None,seg=32):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=16,radius=r,location=loc);o=bpy.context.object;o.name=name;o.parent=parent;apply(o,m)
 for p in o.data.polygons:p.use_smooth=True
 return o

def parent_obj(name,loc):o=bpy.data.objects.new(name,None);sc.collection.objects.link(o);o.location=loc;return o

def ring(name,z,r,w,m,parent):
 bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=w,major_segments=48,minor_segments=10,location=(0,0,z));o=bpy.context.object;o.name=name;o.parent=parent;apply(o,m);return o

def piece(kind,loc,m,trim):
 p=parent_obj(kind,loc)
 base=[(.0,0),(.35,0),(.41,.055),(.41,.12),(.37,.18),(.30,.20),(.28,.25),(.30,.32),(.25,.40),(.18,.49),(.14,.69),(.15,.88),(.23,.93),(.25,1.0),(.22,1.065),(.0,1.065)]
 if kind=='pawn':
  lathe(kind,base,m,p);sphere('Pawn sphere',(0,0,1.23),.245,m,p);ring('Base inlay',.13,.38,.018,trim,p);ring('Collar',.98,.235,.017,trim,p)
 else:
  b=[(r,z*1.38) for r,z in base[:-1]]+[(.20,1.50),(.28,1.58),(.34,1.70),(.32,1.77),(.20,1.82),(.11,1.87),(0,1.87)]
  lathe(kind,b,m,p);ring('Base inlay',.17,.38,.021,trim,p);ring('Collar',1.37,.235,.02,trim,p);ring('Crown band',1.70,.32,.025,trim,p)
  if kind=='queen':
   for i in range(8):
    a=2*pi*i/8; sphere('Crown jewel',(.29*cos(a),.29*sin(a),1.82),.058,trim,p,16)
   sphere('Crown top',(0,0,1.97),.10,trim,p)
  else:
   vert=cube('King cross upright',(0,0,2.00),(.105,.10,.37),trim,.022);vert.parent=p
   horiz=cube('King cross horizontal',(0,0,2.07),(.31,.10,.105),trim,.022);horiz.parent=p
 return p
# Board a1 dark; rank increases toward back
cube('Board plinth',(0,0,-.38),(8.65,8.65,.60),edge,.13)
cube('Metal surround',(0,0,-.13),(8.35,8.35,.20),gold,.07)
for rank in range(8):
 for file in range(8):cube('Tile',(file-3.5,rank-3.5,-.027),(.99,.99,.12),black if (file+rank)%2==0 else cream,.016)
# Surrounding fantasy palace, separated from playable board
cube('Floor',(0,0,-.81),(200,200,.25),stone,.0)
for x in [-7,-5.7,5.7,7]:
 for y in [6,12]:
  cube('Column foot',(x,y,-.5),(1.15,1.15,.55),stone,.09)
  cube('Tall column',(x,y,2.8),(.72,.72,6.7),stone,.07)
  cube('Capital',(x,y,6.2),(1.15,1.15,.45),gold,.065)
  cube('Arcane inset',(x,y-.37,2.4),(.15,.027,3.0),blueglow,.014)
# white pawn at a7, kings h8 and f6, legal position. a8 empty.
pawn=piece('pawn',(-3.5,2.5,.035),ivory,gold);queen=piece('queen',(-3.5,3.5,.035),ivory,gold)
whiteking=piece('king',(1.5,1.5,.035),ivory,gold);blackking=piece('king',(3.5,3.5,.035),dark,gold)
# Coordinates on the two featured squares only; light script, easy visual association.
def label(s,x,y):
 cv=bpy.data.curves.new(s,'FONT');cv.body=s;cv.align_x='CENTER';cv.size=.14;cv.extrude=.002; ob=bpy.data.objects.new(s,cv);sc.collection.objects.link(ob);ob.location=(x,y,.044);apply(ob,gold)
label('a7',-3.5,2.08);label('a8',-3.5,3.08)
# animated orbiting spark points (shared mesh) 
random.seed(14)
master=sphere('Magic particle',(0,0,-20),.04,spark,None,12); master.hide_render=True
particles=[]
for i in range(42):
 o=bpy.data.objects.new('Magic mote',master.data);sc.collection.objects.link(o);particles.append((o,random.random()*2*pi,random.uniform(.25,.85),random.random(),random.uniform(.6,1.4)))
# Light rig

def area(name,loc,color,power,size,target):
 l=bpy.data.lights.new(name,'AREA');l.energy=power;l.color=color;l.shape='DISK';l.size=size;o=bpy.data.objects.new(name,l);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler();return o
area('Warm key',(-5,-3,6),(1,.70,.37),1600,4,(-2,2,1));area('Cool rim',(-5.5,7,5),(.28,.63,1),2100,4,(-2,3,1));area('Fill',(5,1,5),(.36,.62,1),700,6,(0,0,0));area('Top gold',(0,8,8),(1,.63,.24),1600,5,(0,2,0))
ld=bpy.data.lights.new('Transformation glow','POINT');ld.color=(1,.38,.045);ld.shadow_soft_size=.75;pt=bpy.data.objects.new('Transform light',ld);sc.collection.objects.link(pt);pt.location=(-3.5,3.5,1.2)
# Camera + subtle bloom
camd=bpy.data.cameras.new('Camera');cam=bpy.data.objects.new('Camera',camd);sc.collection.objects.link(cam);sc.camera=cam;camd.lens=43
sc.use_nodes=True;nt=sc.node_tree;nt.nodes.clear();rl=nt.nodes.new('CompositorNodeRLayers');gl=nt.nodes.new('CompositorNodeGlare');gl.glare_type='FOG_GLOW';gl.quality='MEDIUM';gl.threshold=1.25;gl.size=7;out=nt.nodes.new('CompositorNodeComposite');nt.links.new(rl.outputs['Image'],gl.inputs['Image']);nt.links.new(gl.outputs['Image'],out.inputs['Image'])

def smooth(x):x=max(0,min(1,x));return x*x*(3-2*x)
def setup(frame):
 t=(frame-1)/sc.render.fps; travel=smooth((t-1.2)/1.55);trans=smooth((t-2.8)/.95);pawn.location.y=2.5+travel;pawn.scale=(max(.001,1-trans),)*3;queen.scale=(max(.001,trans),)*3
 ld.energy=80+1000*math.exp(-((t-3.3)/.55)**2)+100*trans
 for o,phase,r,off,vel in particles:
  fade=smooth((t-1.9)/.8)*(1-smooth((t-4.4)/1.35));a=phase+t*3.0;z=.15+((off+(t-2)*.39*vel)%1)*2.5
  o.location=(-3.5+cos(a)*r,3.5+sin(a)*r,z);o.scale=(max(.001,fade*vel),)*3
 # one continuous slow orbit with pullback as queen appears
 f=smooth(t/7); cam.location=(-6.3+1.7*f, -1.4+1.5*f,2.8+1.25*f);target=Vector((-3.5+.5*f,2.7+.8*travel,.85+.26*trans));cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();camd.lens=43-8*f
if os.getenv('TEST'):
 setup(int(os.getenv('TEST')));sc.render.filepath=os.path.join(OUT,'test.png');bpy.ops.render.render(write_still=True)
else:
 for frame in range(1,57):
  setup(frame);sc.render.filepath=os.path.join(OUT,'frames',f'{frame:04d}.png');bpy.ops.render.render(write_still=True)
