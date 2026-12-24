// Public evidence for ZETA. A drawing choice is never a measured machine dimension.
(function(root) {
  const sources=[
    ['Harwell booklet 1958','Facts about ZETA','UKAEA, AERE Harwell','https://www.chilton-computing.org.uk/ChiltonCatalog/1960s.facts-about-zeta/1960s.facts-about-zeta.pdf#page=8','Early 1958','Size, current, pulse, capacitor bank and cost (pp. 6–8), start dates (p. 4), press statement (pp. 1–5), general layout (p. 9), layout drawings (pp. 13–17), photograph (p. 23).'],
    ['Diagnostics paper 1958','Diagnostic Techniques used in Controlled Thermonuclear Research at Harwell (P/1520)','2nd UN conference on atomic energy, Geneva','https://web.archive.org/web/20081206124311/http://www-naweb.iaea.org/napc/physics/2ndgenconf/data/Proceedings%201958/papers%20Vol32/Paper45_Vol32.pdf','September 1958','Wall, windows, gas, axial field, density and neutron energies (pp. 365–378).'],
    ['Theory paper 1958','Theoretical Problems Suggested by ZETA (P/2)','2nd UN conference on atomic energy, Geneva','https://web.archive.org/web/2008/http://www-naweb.iaea.org/napc/physics/2ndgenconf/data/Proceedings%201958/papers%20Vol32/Paper07_Vol32.pdf','September 1958','Tube radius (p. 65), a temperature estimate near one million kelvin (p. 67).'],
    ['Lawson survey','Progress toward fusion energy breakeven and gain as measured against the Lawson criterion','arXiv 2105.10954','https://arxiv.org/pdf/2105.10954#page=24','2021','Density, temperature and confinement time of ZETA and RFX-mod (Table VII, p. 24), lowest triple product for ignition (Table III).'],
    ['Press report, February 1958','Science: Toward H-Power','TIME','https://time.com/archive/6803362/science-toward-h-power/','1958-02-03','Two iron cores linked with an aluminium ring.'],
    ['Press report, May 1958','Science item on the ZETA neutrons','TIME','https://content.time.com/time/magazine/article/0,9171,936923,00.html','1958-05-26','The correction announced by the director of Harwell.'],
    ['Neutron spectrum paper','Measurement of the Neutron Spectrum from Zeta','Nature 181, 1630–1632','https://www.nature.com/articles/1811630a0','June 1958','Title, authors and issue. The paper itself is behind a paywall and was not read.'],
    ['Results paper 1958','Controlled Release of Thermonuclear Energy: Production of High Temperatures and Nuclear Reactions in a Gas Discharge','Nature 181, 217–220','https://www.nature.com/articles/181217a0','January 1958','Title, authors and issue. The paper itself is behind a paywall and was not read.'],
    ['Later account 2008','The story of ‘Britain’s Sputnik’','BBC News','http://news.bbc.co.uk/1/hi/sci/tech/7190813.stm','2008-01-15','Interviews about the press conference and the headlines of 25 January 1958.'],
    ['Biography of D. C. Robinson','Derek Robinson, 1941–2002','Biographical Memoirs of Fellows of the Royal Society','https://scientific-publications.ukaea.uk/wp-content/uploads/Published/Biogr.Mems-Fell.R.Soc_.pdf#page=7','2011','Later years of ZETA: self-reversal of the field (p. 400), laser measurement of the electrons (p. 401), the Moscow measurements (pp. 404–405).'],
    ['Relaxation theory 1974','Relaxation of Toroidal Plasma and Generation of Reverse Magnetic Fields','Physical Review Letters 33, 1139','https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.33.1139','1974-11-04','A theory of field reversal that agrees with ZETA. Only the abstract was read.'],
    ['Moscow mission','Mission to Moscow: 50 years on','UKAEA','https://www.ukaea.org/news/mission-to-moscow-50-years-on/','2019-11-22','The 1969 trip of the Culham team.'],
    ['Quiet period 1966','Plasma confinement during a period of reduced fluctuations in ZETA','Plasma Physics','https://iopscience.iop.org/article/10.1088/0032-1028/9/1/302','Received July 1966','Confinement lasts longer in the quiet period. Only the abstract was read.'],
    ['Biography of P. Thonemann','Professor Peter Thonemann – A Reflection of his Life','Swansea University','https://www-2018.swansea.ac.uk/science/news/professorpeterthonemann-areflectionofhislife.php','Undated','ZETA authorised in 1954, 1 MA in 1968 before it was switched off.']
  ];
  const SOURCES=sources.map(([short,title,who,url,date,gives],i)=>({id:'S'+(i+1),short,title,who,url,date,gives,accessed:'2026-12-22'}));
  const GROUPS=[{id:'ring',name:'Gas and torus'},{id:'drive',name:'Transformer and coils'},{id:'service',name:'Vacuum and supports'}];
  const a='assumed',u='awaiting',d='derived';
  const PARTS=[],SUBMAP={},SUBDOCS={};
  function part(id,name,group,count,color,what,specs,know,basis=a,basisNote){
    PARTS.push({id,name,group,count,color,what,specs,know,basis,basisNote,connects:[]});
  }
  function sheet(id,sub,rows,note,key=id+'|'+sub){
    SUBMAP[id+'|'+sub]=key;
    SUBDOCS[key]={title:sub,rows,note};
  }

  part('plasma','Plasma','ring',1,'#f6509e','A ring of hot, electrically charged gas. A large current flows through it. The field of that current squeezes the gas and pulls it away from the wall.',[
    ['Highest current, 1957–58','200 kA','S1'],['Highest current, later','about 1 MA',['S10','S14']],['Pulse length','up to 5 ms','S1'],['Repetition','one pulse every 10 s',['S1','S2']],['Gas','Deuterium, often with 5% nitrogen','S2'],
    ['Filling pressure','1.25 × 10⁻⁴ mmHg','S2'],['Filling pressure in SI','1.25 × 10⁻⁴ × 133.3 = 0.0167 Pa',d],['Highest electron density the microwaves could measure','3 × 10¹⁹ m⁻³','S2'],['Density in the later survey','10²⁰ m⁻³','S4'],
    ['Temperature claimed in January 1958','2 to 5 million °C','S1'],['Ion temperature in a later survey','0.09 keV','S4'],['The same in kelvin','0.09 × 11.6 = 1.0 million K',d],['Colour of the light',null,u]
  ],'The claimed temperature came from the width of light lines. Moving gas also makes these lines wider, so the method can read too high. The microwaves could not pass through the densest gas. The pink colour is a drawing choice.');
  sheet('plasma','Edge of the gas',[['Radius drawn','0.30 m',a],['Radius of the tube','0.5 m',['S1','S3']],['Shape','Smooth ring',a]],'The real gas ring moved and twisted. The drawing shows only that it was meant to stay off the wall.');

  part('torus','Aluminium torus','ring',12,'#d6d9df','A hollow aluminium ring that holds the gas. The tube is 1 m wide inside.',[
    ['Mean diameter','3 m','S1'],['Major radius','3 ÷ 2 = 1.5 m',d],['Bore','1 m','S1'],['Aspect ratio','1.5 ÷ 0.5 = 3',d],['Material','Aluminium',['S1','S2']],['Wall thickness','1 inch','S2'],['Wall in SI','1 × 25.4 = 25.4 mm',d],
    ['Number of sections',null,u],['Inner lining',null,u],['Insulating gaps',null,u]
  ],'Photographs and drawings in the 1958 booklet show short sections with flanges. The number was not found, so the 12 sections are a guess.','spec','Bore, diameter and wall are published. Sections and flanges are assumed.');
  sheet('torus','Tube wall',[['Inner radius','1 ÷ 2 = 0.5 m',d],['Section length drawn','30° of the ring',a]],'Openings for pumps, windows and instruments are not cut into the wall.');
  sheet('torus','First flange',[['Outer radius drawn','0.58 m',a],['Thickness drawn','20 mm',a],['Bolts','Not drawn',a]],'Each section has a flange at both ends. The joint is schematic.');
  sheet('torus','Second flange',[['Outer radius drawn','0.58 m',a],['Thickness drawn','20 mm',a],['Bolts','Not drawn',a]],'It faces the first flange of the next section.');

  part('core','Iron cores','drive',2,'#4d5866','Two upright iron rings, each linked with the torus like two links of a chain. They are the core of a large transformer. The gas ring is its secondary winding, with a single turn.',[
    ['Number','2','S5'],['Material','Iron','S1'],['Role','Core of a pulse transformer','S1'],['Size',null,u],['Mass',null,u]
  ],'When the current in the pulse winding changes, the magnetic flux in the iron changes too. This drives a current round the gas ring. No opened source gives the size or mass of the cores.');
  sheet('core','Iron ring',[['Inner radius drawn','0.78 m',a],['Outer radius drawn','1.18 m',a],['Width drawn','0.44 m',a],['Position','On opposite sides of the torus','S1']],'The drawn ring is just large enough to pass round the tube, its coils and the conductors. A closed ring cannot slide off the torus: the exploded view only sets it aside.');
  sheet('core','Cradle',[['Shape','Two blocks',a]],'How the cores stood on the floor was not found.');

  part('windings','Pulse and bias windings','drive',32,'#cc6637','Conductors wound round the iron rings. They pass between the tube and the iron and run back over the side of the ring. The pulse winding receives the energy of a capacitor bank.',[
    ['Energy of the bank','500 kJ','S1'],['Highest voltage','25 kV','S1'],['Capacitance','2 × 500 kJ ÷ (25 kV)² = 1.6 mF',d],['Discharge time','3 ms','S1'],['Number of turns',null,u],['Drawn','2 cores × 16 = 32 pairs',a]
  ],'The cutaway in the 1958 booklet shows conductors clamped in pairs on the face of the core. It labels one as pulse winding and one as bias winding. The text does not explain the bias winding. The capacitor bank is not drawn.');
  sheet('windings','Pulse conductor',[['Section drawn','34 × 34 mm',a],['Gap to the iron drawn','18 mm',a],['Shape','Closed loop',a]],'Real turns are joined to each other and to the capacitor bank. The connections are not drawn.');
  sheet('windings','Bias conductor',[['Section drawn','34 × 34 mm',a],['Task',null,u]],'It lies beside the pulse conductor in each pair.');

  part('axial','Axial field coils','drive',24,'#ce8047','Narrow coils wrapped round the tube. They make a steady field along the ring, which holds back the twisting of the gas.',[
    ['Usual field','160 gauss','S2'],['Field in SI','160 ÷ 10 000 = 0.016 T',d],['Highest field in the paper','360 gauss','S2'],['Number of coils',null,u],['Coils drawn','360° ÷ 15° = 24',a]
  ],'The booklet drawing and photograph show separate coils with bare tube between them. The number and size are guesses.');
  sheet('axial','Coil turns',[['Turns drawn','4 bands',a],['Width drawn','81 mm',a],['Outer radius drawn','0.59 m',a]],'Four bands show that each coil has several turns. Their real number was not found.');

  part('pumps','Pumping lines','service',2,'#b9b3a6','Wide pipes below the torus lead to vacuum pumps. A cold trap beside the pipe freezes out vapour before it can reach the torus.',[
    ['Pipes seen','2','S1'],['Cold trap','Named in the drawing','S1'],['Pumping speed',null,u],['Lowest pressure reached',null,u]
  ],'The 1958 cutaway drawing shows two wide pipes, a cold trap and a vacuum pump. Position and size are guesses.');
  sheet('pumps','Pumping pipe',[['Outer diameter drawn','0.26 m',a],['Position drawn','45° and 135°',a]],'The opening in the torus wall is not drawn.');
  sheet('pumps','Cold trap',[['Diameter drawn','0.24 m',a]],'A cold surface holds oil and water vapour back.');
  sheet('pumps','Vacuum pump',[['Shape','Simple cylinder',a],['Type',null,u]],'Only its place below the machine is known from the drawing.');

  part('frame','Supports','service',6,'#637b96','Posts that carry the torus. The booklet drawings show a base under the machine, and no text describes it.',[
    ['Base seen in drawings','Yes','S1'],['Shape and number drawn','6 posts',a],['Height above the floor',null,u]
  ],'The posts only show that the ring stood free of the floor.');
  sheet('frame','Post and foot',[['Width drawn','0.14 m',a],['Floor level drawn','1.5 m below the ring centre',a]],'The level is chosen so that the cores stand on the floor.');

  const JOINS=[
    ['plasma','torus','The gas fills the torus. During the pulse its field pulls it away from the wall.','S1'],
    ['core','torus','Each iron ring passes through the hole of the torus and round the outside.',['S1','S5']],
    ['core','plasma','The changing flux in the iron drives the current in the gas.','S1'],
    ['core','windings','The windings are wound round the iron rings.','S1'],
    ['windings','plasma','The pulse winding is the primary of the transformer, and the gas is the secondary.','S1'],
    ['axial','torus','The coils are wrapped round the tube.','S1'],
    ['axial','plasma','Their steady field runs along the gas ring.','S2'],
    ['pumps','torus','The pipes empty the torus before the gas is let in.','S1'],
    ['frame','torus','The posts stand under the flanges.',a]
  ].map(([x,y,n,tag])=>{for(const p of PARTS)if([x,y].includes(p.id))p.connects.push(p.id===x?y:x);return[x,y,n,[].concat(tag)]});
  const ORDER={
    torus:{tag:a,steps:[
      {subs:['First flange','Second flange'],say:'Separate the flanges'},
      {subs:['Tube wall'],say:'The tube wall remains'}
    ]}
  };
  const GLOSSARY=[
    ['Pinch','A plasma squeezed by the magnetic field of its own current.'],
    ['Torus','A ring with a round section, like a tyre.'],
    ['Deuterium','Heavy hydrogen. Its nucleus holds one proton and one neutron.'],
    ['Secondary','The winding of a transformer in which the current is induced.'],
    ['Thermonuclear','Caused by the random motion of particles in a hot gas.'],
    ['Triple product','Density × temperature × confinement time. It shows how close a plasma is to ignition.'],
    ['Gauss','An older unit of magnetic field. 10 000 gauss are 1 tesla.'],
    ['Capacitor bank','Many capacitors that store electrical energy and release it quickly.']
  ].map(([term,def])=>({id:term.toLowerCase().replace(/ /g,'-'),term,def,match:new RegExp('\\b'+term+'(?:s|es)?\\b','i')}));
  const NOT_DRAWN=[
    ['Capacitor bank','It stood beside the machine and stored 500 kJ. No layout with sizes was found.','S1'],
    ['Windows','Light left through a quartz window over a slit, X-rays through 0.4 mm of aluminium. The booklet marks one viewing window on the tube. The other places were not found.','S2'],
    ['Building','The booklet shows the machine inside a thick-walled enclosure.','S1'],
    ['Inner lining and insulating gaps','No opened source describes them.',u],
    ['Instruments','Detectors, spectrographs and microwave antennas are left out.','S2']
  ];
  const VESSEL_VIEW={label:'Torus wall',parts:['torus']};

  const UI={
    fullName:'ZETA, a toroidal pinch',file:'ZETA',plate:'ZETA',
    scope:'Reference only. This page tells the story of ZETA with a schematic model. The bore, the diameter and the wall of the torus follow published numbers. The iron cores, windings, coils, pumps and supports are drawn from descriptions, and their sizes are assumed. Nothing here is a construction drawing.',
    helpChoose:'Click a part or use the component list. Double-click to inspect it. The search also finds values and sources.',
    helpExtra:[['Cutaway','C takes away the front third of the torus and shows the gas ring inside.']],
    plasmaSwatch:'#f6509e',
    name:'ZETA',model:'1957',kind:'Toroidal pinch',place:'AERE Harwell, United Kingdom',
    about:'The name means Zero Energy Thermonuclear Assembly: its fusion reactions gave only about a million millionth of the energy put in. ZETA started on 12 August 1957. It pushed a large current through a ring of deuterium gas. In January 1958 its neutrons were presented as a likely sign of fusion in a hot gas. In May 1958 Harwell announced that they were not. The model on this page is schematic.',
    aboutTags:['S1','S6'],
    example:{label:'See how the rings link',hash:'#part=core'},
    guideTitle:'The story of ZETA',
    guideIntro:'Follow the machine from the first pulse to the neutron claim, its correction and what came after.',
    guide:[
      {name:'A transformer with one turn of gas',hash:'#part=core',text:'A capacitor bank sends its energy into the pulse winding. The iron cores carry the changing flux through the torus. That drives up to 200 kA round the ring of gas, for up to 5 ms.',tags:['S1']},
      {name:'The pinch',hash:'#cut=1',text:'The field of the current squeezes the gas and pulls it off the wall. A gas ring like this soon bends and twists. A steady field along the ring, usually 0.016 T, holds that back.',tags:['S1','S2']},
      {name:'Neutrons, August 1957',text:'ZETA was authorised in 1954 and started on 12 August 1957. On 30 August it first ran in conditions that gave nuclear reactions. With deuterium in the ring, up to 3 million neutrons came out per pulse.',tags:['S1','S14']},
      {name:'The claim, January 1958',text:'On 23 January 1958 Sir John Cockcroft spoke to the press at Harwell. The statement was sure about the temperature: about 5 million degrees. It was careful about the neutrons: it was not yet certain that all of them came from a thermonuclear process. His personal view was that he was “90 per cent certain” of a thermonuclear reaction. The headlines followed on 25 January. A paper in Nature that month reported high temperatures and nuclear reactions.',tags:['S1','S8','S9']},
      {name:'The test',text:'In a hot gas the deuterons move in all directions, so the neutrons have the same mean energy on every side. The Harwell team looked along the ring, in line with the current. They measured 47 tracks of protons struck by neutrons, reversed the current and measured 41 more. The mean energy changed from 2.66 to 2.33 MeV. So the deuterons had a net motion along the current.',tags:['S2'],strip:{
        title:'Neutron energy seen along the ring',unit:'MeV',x:[2.25,2.75],ticks:[2.3,2.4,2.5,2.6,2.7],
        marks:[{x:2.33,e:.02,name:'Reversed',main:true},{x:2.45,e:.022,name:'Test source'},{x:2.66,e:.02,name:'Normal current',main:true}],
        alt:'Neutron energies: 2.66 MeV with the normal current, 2.33 MeV with the current reversed, 2.45 MeV for a test source.',
        caption:'The bars show the published uncertainty of ± 0.02 MeV. Fusion in a hot gas would give the same energy for both directions.'}},
      {name:'The correction, May 1958',text:'In May 1958 the director of Harwell, Basil Schonland, announced that the neutrons did not come from a uniformly hot gas. They were real, but apparently fast deuterons had hit slow ones. The measurement was published in Nature in June and summarised at Geneva in September. A Harwell theory paper of the same year put the temperature nearer 1 million degrees.',tags:['S2','S3','S6','S7']},
      {name:'What was learned',text:'ZETA kept running as a physics machine. In a quiet period of the pulse the field along the ring reversed at the edge by itself, and the plasma stayed confined longer. In 1968 the current reached 1 MA, and later the machine was switched off. In 1974 a theory of J. B. Taylor explained the reversal. It is the basis of the reversed-field pinch, the family of RFX-mod.',tags:['S4','S10','S11','S13','S14']},
      {name:'From ZETA to Moscow',text:'In the 1960s laser light was used to measure the electron temperature in ZETA: about 0.17 keV. In 1969 a team from Culham took this method to the T-3 tokamak in Moscow and found more than 1 keV.',tags:['S10','S12']}
    ],
    keyRefs:['S1','S2'],
    keyFigures:[['torus','Mean diameter','Mean diameter'],['plasma','Highest current, 1957–58','Gas current'],['windings','Energy of the bank','Bank energy'],['torus','Bore','Tube bore']],
    materials:[['steel','Aluminium torus'],['steel2','Flanges and vacuum pumps'],['iron','Iron cores'],['copper','Pulse winding'],['teal','Bias winding'],['bronze','Axial field coils'],['inconel','Pumping pipes'],['glass','Cold traps'],['blue','Supports and cradles']],
    voiceExample:'iron cores'
  };
  // The Lawson chart. The notes say how this machine's own point was estimated.
  const LAWSON={
    lead:'A power plant needs hot, dense plasma that keeps its heat. The chart combines the three in one number, the triple product.',t:[.05,100],n:[1e14,1e23],
    curve:{name:'Ignition line, D–T',label:['D–T ignition',20,2.2e22],what:'Our own calculation from the published fusion rate, for a clean 50:50 fuel. Lowest at 3.0 × 10²¹ near 14 keV',tag:'derived',
      points:[[4.6,3.64e22],[5,1.64e22],[6,7.55e21],[7,5.26e21],[8,4.24e21],[10,3.35e21],[12,3.04e21],[14,2.95e21],[17,3.04e21],[20,3.28e21],[25,3.9e21],[30,4.74e21],[40,7.03e21],[50,1.02e22],[70,1.94e22],[100,4.22e22]]},
    points:[
      {name:'ZETA',what:'1957, at 140 to 180 kA',t:.09,n:9e14,tag:['S4','derived'],kind:'own',at:[11,4,'start']},
      {name:'RFX-mod',what:'2008, reversed-field pinch',t:1,n:7.5e16,tag:'S4',kind:'ref'}
    ],
    notes:[
      ['ZETA at 140 to 180 kA: 10²⁰ m⁻³ × 0.09 keV × 0.0001 s = 9 × 10¹⁴. The survey gives 2.9 × 10²¹ keV s m⁻³ at 14 keV as the lowest value for ignition. That is 2.9 × 10²¹ ÷ 9 × 10¹⁴ = 3 million times more. Our curve agrees with the survey.',['S4']],
      ['The survey cites the 1959 design paper, which was not opened. It took the ion density from the electrons and does not say how the confinement time was found. Treat the point as an estimate.',['S4']],
      ['For RFX-mod the survey set the ion temperature equal to the electron temperature.',['S4']]
    ]
  };
  // Install view: only joints that are drawn. Quantities are drawn quantities for one joint.
  const sectionJoint=j=>{
    const name=k=>'Section '+k%12*30+'° to '+(k%12*30+30)+'°',at=j*30+30,near=name(j),next=name(j+1);
    return {id:'torus-'+String(j+1).padStart(2,'0'),group:'torus',name:'Joint at '+at+'°',size:'Flange pair',side:'At '+at+'° round the ring',show:['torus',near],ends:[near,next],tags:['assumed'],
      note:'Photographs in the 1958 booklet show short sections with flanges. Their number, their size and this joint are assumed. Bolts are not drawn.',
      kit:[{doc:'torus|First flange',title:'First flange',qty:1,kind:'fitted',tag:'assumed',from:['torus',near,'First flange']},{doc:'torus|Second flange',title:'Second flange',qty:1,kind:'fitted',tag:'assumed',from:['torus',next,'Second flange']}],
      gaps:[['Sections','Real number of sections and their angles'],['Seal','Seal type, material and replacement criteria'],['Fasteners','Number, thread, grade and torque'],['Insulation','Whether this joint had an insulating gap'],['Acceptance','Leak test and acceptance criteria']]};
  };
  const INSTALL={
    RELEASE:{status:'Reference only',rev:'Study R1',date:'2026-12-24',config:'ZETA study model',
      statusNote:'Most of this sheet is assumed. The booklet shows sections with flanges, but not how many there were or how they were joined. The 12 joints and their sizes are drawing choices. This is not a work instruction.'},
    GROUPS:[{id:'torus',name:'Aluminium torus',size:'Joints between sections'}],
    JOINTS:Array.from({length:12},(_,j)=>sectionJoint(j))
  };
  root.MACHINE_DOCS={UI,VESSEL_VIEW,SOURCES,GROUPS,PARTS,JOINS,ORDER,SUBMAP,SUBDOCS,GLOSSARY,NOT_DRAWN,LAWSON,INSTALL};
})(globalThis);
