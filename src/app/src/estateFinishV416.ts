// Recognition studies, not surveyed elevations. The only per-vertex inputs are
// the original four panel coordinates. Modulo six retains the existing phases.
export const estateFinishV416 = `
  vec2 pitch = max(fwidth(vPanel.xy), vec2(.001));
  if (vPanel.z > 0.0) {
    vec2 local = fract(vPanel.xy);
    vec2 edge = abs(local - .5);
    vec2 aa = pitch * .5;
    float row = floor(vPanel.y);
    float bay = floor(vPanel.x);
    float code = floor(vPanel.w + .5);
    float phase = mod(code, 6.);
    float family = floor(code / 6.);
    float stepped = float(family == 1.); // northern and western estates
    float ribbon = float(family == 2.);  // long east Berlin rows
    float tower = float(family == 3.);
    float cycle = 6. + 2. * stepped - tower;
    float offset = mod(bay + phase, cycle);
    float stair = 1. - step(.5, offset);
    float entrance = stair * (1. - step(.5, row));
    float loggia = (1. - step(1.5 + stepped, mod(offset - 3., cycle))) * step(1., row);
    float resolved = 1. - smoothstep(.08,.38,max(pitch.x,pitch.y));
    vec3 stucco = diffuseColor.rgb;
    vec3 enamel = mix(vec3(.18,.35,.37), vec3(.61,.29,.15), step(2.5,phase));
    enamel = mix(enamel, mix(vec3(.12,.25,.38),vec3(.69,.38,.095),step(2.5,phase)), stepped);
    enamel = mix(enamel, mix(vec3(.25,.39,.33),vec3(.53,.22,.15),step(2.5,phase)), ribbon);
    vec3 plaster = mix(stucco,enamel,stair * (.46 + .25 * stepped));
    // Recessed entrance portals and offset stair lights. The ground
    // opening is cosmetic and never changes the collision polygon.
    vec2 size = mix(vec2(.31,.28), vec2(.44,.38), loggia);
    size.x -= stair * .12;
    size += vec2(.13,.135) * entrance;
    vec2 opening = vec2(local.x, local.y + .075 * entrance - .065 * stair * (1.-entrance));
    vec2 depth = size - abs(opening - .5);
    vec2 reveal = smoothstep(-aa,aa,depth);
    vec2 pane = smoothstep(.037-aa,.037+aa,depth);
    vec2 joint = smoothstep(vec2(.493) - aa,vec2(.493) + aa,edge);
    float band = smoothstep(.39-aa.y,.39+aa.y,edge.y);
    plaster = mix(plaster,stucco*.82,band * (.36*ribbon + .27*tower));
    plaster *= 1. - .20 * max(joint.x,joint.y) * resolved;
    float mullion = smoothstep(.015-aa.x,.015+aa.x,abs(opening.x-mix(.46,.5,stair)));
    float lintel = smoothstep(.014-aa.y,.014+aa.y,abs(opening.y-(.64+.12*entrance)));
    float variation = fract(bay * .389 + row * .657 + phase * .17);
    vec3 sky = mix(vec3(.062,.103,.139), vec3(.33,.48,.55), opening.y);
    sky *= .87 + .22 * variation;
    // A deeply shaded balcony soffit, inset glazing and sunlit sill. All
    // divisions share one opaque surface, including rail and parapet.
    float topShade = smoothstep(size.y-.14-aa.y, size.y-.14+aa.y, opening.y-.5);
    float sideShade = 1.-smoothstep(.035-aa.x,.115+aa.x,depth.x);
    sky *= 1. - .24*loggia - .32*entrance - resolved*(.21*topShade + .14*sideShade);
    vec3 frame = mix(stucco * 1.14,vec3(.082,.104,.128), max(loggia,entrance));
    frame *= 1. + resolved * (.17 * (1.-step(.5,opening.y)) - .25 * topShade);
    vec3 window = mix(frame, sky, pane.x * pane.y * mullion * lintel);
    float railTop = .35 + .035*stepped;
    float rail = 1.-smoothstep(railTop-aa.y,railTop+aa.y,local.y);
    float cap = 1.-smoothstep(.014-aa.y,.014+aa.y,abs(local.y-railTop));
    float split = 1.-smoothstep(.008-aa.x,.008+aa.x,abs(fract(local.x*3.)-.5)/3.);
    vec3 infill = mix(enamel,stucco,.32+.24*stepped);
    infill *= 1.-resolved*(.25*split + .16*(1.-smoothstep(.13,.2,local.y)));
    window = mix(window,infill,rail*loggia);
    window = mix(window,stucco*1.14,cap*resolved*loggia);
    vec3 detail = mix(plaster,window,reveal.x*reveal.y);
    float hood = (1.-smoothstep(.036-aa.y,.036+aa.y,abs(local.y-.887))) *
      (1.-smoothstep(.42-aa.x,.42+aa.x,edge.x));
    detail = mix(detail,enamel*.76,entrance * hood);
    // Keep the original integrated distant colour, hiding subpixel repeats.
    float subpixel = smoothstep(.16,.73,max(pitch.x,pitch.y));
    vec3 paint = mix(detail, mix(stucco, vec3(.18,.26,.30), .36), subpixel);
    float coping = 1. - smoothstep(.052-aa.y,.052+aa.y,vPanel.z-vPanel.y);
    float plinth = 1. - smoothstep(.18-aa.y,.18+aa.y,vPanel.y);
    diffuseColor.rgb = mix(paint, stucco*.58, max(coping,plinth*(1.-entrance*resolved)));
  }
`;
