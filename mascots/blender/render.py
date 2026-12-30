# Renders the expressions of a mascot on a transparent background, one PNG per timeline marker.
#   python render.py <mascot.blend> <out prefix> <size px> <samples> <yaw> <elevation> <distance> <target z> [name,name]
# Cameras used in the guide: Cubit 12 6 12.5 .2    Rosepetal 8 4 13 2.25
# Yaw 0 is the front, 90 its left side, 180 the back.
import bpy,sys
from mathutils import Vector
import math
B,OUT,RES,SPP,YAW,EL,DIST,TZ=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),*map(float,sys.argv[5:9]); solo=sys.argv[9].split(',') if len(sys.argv)>9 else None
bpy.ops.wm.open_mainfile(filepath=B); S=bpy.context.scene; c=S.camera; t=Vector((0,0,TZ)); y,e=map(math.radians,(YAW,EL))
c.location=t+Vector((math.sin(y)*math.cos(e),-math.cos(y)*math.cos(e),math.sin(e)))*DIST; c.rotation_euler=(t-c.location).to_track_quat('-Z','Y').to_euler()
S.render.resolution_x=S.render.resolution_y=RES; S.cycles.samples=SPP; S.render.use_persistent_data=True
for m in sorted(S.timeline_markers,key=lambda m:m.frame):
    if solo and m.name not in solo: continue
    S.frame_set(m.frame); S.render.filepath=f'{OUT}-{m.name}.png'; bpy.ops.render.render(write_still=True)
