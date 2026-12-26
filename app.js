
'use strict';
/* ═══════════════════════════════════════════════════════════════════════════
   Tooner Stoodio (formerly ME442 Dash) v2 — live viewer / logger for Motorsport Electronics ME221/ME442.
   Talks to the ECU over USB with Web Serial. Only read-only requests are sent.
   ═══════════════════════════════════════════════════════════════════════════ */
const NAMES = {"1":"RPM","2":"Sync status","3":"Lost sync count","4":"Injector duty","5":"MAP Raw","6":"MAP","7":"TPS Raw","8":"TPS","9":"Primary Load","10":"Secondary Load","11":"O2 Raw","12":"O2 Val","13":"Coolant Temp. Raw","14":"Coolant Temp.","15":"Intake Air Temp. Raw","16":"Intake Air Temp.","17":"Battery Voltage Raw","18":"Battery Voltage","19":"Analog Spare Raw 1","20":"Analog Spare 1","21":"Analog Spare Raw 2","22":"Analog Spare 2","23":"DBW A Pedal Pos Raw 1","24":"DBW A Pedal Pos Raw 2","25":"DBW A Throttle Pos Raw 1","26":"DBW A Throttle Pos Raw 2","28":"Oil Temp. Raw","29":"Oil Temp.","30":"Oil Press. Raw","31":"Oil Press.","32":"AE Delta","33":"Idle RPM Error","34":"Airflow Est.","35":"Fuelfow Est.","36":"Fuel Press. Raw","37":"Fuel Press.","40":"CAM A Sync Status","41":"CAM B Sync Status","42":"CAM C Sync Status","43":"CAM D Sync Status","45":"Crank Trg. Level PWM","46":"Cam Trg. Level PWM","47":"Crank Trg. Level","48":"Cam Trg. Level","50":"Water Injection Status","512":"Ign. Dwell Base Out","530":"Ign. Adv. Base Out.","531":"Ign. Adv. Add. Base Out.","532":"Ign. Adv. Knock Add","533":"Ign. Adv. CLT Add","534":"Ign. Adv. IAT Add","535":"Ign. Adv. Sec. Load Trim","536":"Ign. Adv. Limiter Add","537":"Ign. Adv. ALS Add","538":"Ign. Adv. AC Add","539":"Ign. Adv. Spark Scatter Add","540":"Ign. Adv. Trailing Spark Delay","541":"Ign. Adv. LC Add","542":"Ign. Adv. TC Add","551":"Inj. Pri. Start Angle","552":"Sec. Inj. Start Angle","570":"Sec. Inj. Dead Time","571":"Sec. Inj. Perc","572":"Sec. Inj. Duty","573":"Sec. Inj. PW","580":"Inj. LC Trim","581":"Inj. Target AFR","582":"Inj. Base VE Out.","583":"Inj. Add Base VE Out.","584":"Inj. AE VE Added","585":"Inj. VE Total","586":"Inj. Base PW","587":"Inj. CLT Trim","588":"Inj. IAT Trim","589":"Inj. Idle Trim","590":"Inj. Sec. Load Trim","591":"Inj. Knock Trim","592":"Inj. Cranking Trim","593":"Inj. ASE Trim","594":"Inj. Limiter Trim","595":"Inj. Lambda Trim","596":"Inj. Overrun Trim","597":"Inj. Dead Time","598":"Inj. INT IAT Trim","599":"Inj. AC Trim","600":"Start. Inj. Crank Trim","601":"Start. Inj. ASE Trim","602":"Start. Inj. ASE Decay Time","603":"Start. Inj. ASE Decay Time Left","604":"Start. Inj. Priming Pulse","605":"Inj. DE. VE Added","609":"DE Delta","610":"DE Raw Trim","611":"DE RPM Clamp Trim","612":"DE VE Trim","613":"DE Captured Delta","614":"DE CLT Trim","615":"DE MAP Delta","616":"DE TPS Delta","620":"AE Raw Trim","621":"AE RPM Clamp Trim","622":"AE VE Trim","623":"AE Captured Delta","624":"AE CLT Trim","625":"AE MAP Delta","626":"AE TPS Delta","630":"Lim. Table RPM","631":"Lim. Hard RPM Curr.","632":"Lim. Ign. Cut Perc.","633":"Lim. Inj. Cut Perc.","635":"Pri. Fan Status","636":"Sec. Fan Status","650":"Idle Ign. Adv. Spark Scatter","651":"Idle OL Duty","652":"Idle Target RPM","653":"Idle Status","654":"Idle PWM Duty","655":"Idle P Comp.","656":"Idle I Comp.","657":"Idle D Comp.","658":"Idle Target RPM Err.","659":"Idle Batt. V Duty Trim","660":"Extra Idle Load SW Status","661":"Idle Stepper Pos.","700":"Knock Acc. Lvl. Raw","701":"Knock CLT Scaling","702":"Knock Acc. Lvl.","703":"Knock Lvl. Rel.","704":"Knock Reading Raw","705":"Knock Status","706":"Knock Cyl 1 Window Start","707":"Knock Reading Peak","708":"Knock Events Count","709":"Knock Cyl 1 Peak","710":"Knock Cyl 2 Peak","711":"Knock Cyl 3 Peak","712":"Knock Cyl 4 Peak","713":"Knock Cyl 5 Peak","714":"Knock Cyl 6 Peak","715":"Knock Cyl 7 Peak","716":"Knock Cyl 8 Peak","717":"Knock Cyl 1 Ev. Cnt","718":"Knock Cyl 2 Ev. Cnt","719":"Knock Cyl 3 Ev. Cnt","720":"Knock Cyl 4 Ev. Cnt","721":"Knock Cyl 5 Ev. Cnt","722":"Knock Cyl 6 Ev. Cnt","723":"Knock Cyl 7 Ev. Cnt","724":"Knock Cyl 8 Ev. Cnt","750":"Boost OL Duty","751":"Boost Target MAP","752":"Boost CL Init Duty","753":"Boost Status","754":"Boost Final Duty","755":"Boost P Comp.","756":"Boost I Comp.","757":"Boost D Comp.","758":"Boost Target MAP Err.","759":"Boost Target Gear Limit","800":"Alt. Ctrl. Status","801":"Alt. Ctrl. Duty","802":"Alt. P Comp.","803":"Alt. I Comp.","820":"Ethanol Content","821":"Fuel Temperature","822":"Flex Fuel - Base Comp.","823":"Flex Fuel - Flex Comp.","830":"Main - Base VE","831":"Main - Target AFR","832":"Main - Base Ign. Adv","833":"Main - Boost OL Duty","834":"Main - Boost CL Target MAP","835":"Main - Primming Pulse","836":"Main - Cranking Trim","837":"Main - Idle OL Duty","838":"Main - ASE Trim","840":"Flex - Base VE","841":"Flex - Target AFR","842":"Flex - Base Ign. Adv","843":"Flex - Boost OL Duty","844":"Flex - Boost CL Target MAP","845":"Flex - Primming Pulse","846":"Flex - Cranking Trim","847":"Flex - Idle OL Duty","848":"Flex - ASE Trim","870":"Cruise Ctrl State","871":"CC Curr RPM Target","872":"CC Curr Speed Target","873":"CC Curr PP Req","874":"CC Enable Switch","875":"Brake Switch","876":"CC - Btn Val","877":"CC - CL P Comp","878":"CC - CL I Comp","900":"Lambda Ext. AFR","901":"Lambda AFR Err. 1","902":"Lambda WB LTT Table Trim","903":"Lambda Status","904":"Lambda LTT Status","905":"Lambda LTT Conf. Lvl.","906":"Lambda LTT Store Tmr.","907":"Lambda Curr AFR 1","908":"Lambda Curr AFR 2","909":"Lambda AFR Err. 2","910":"Lambda WB LTT RT Trim","911":"DBW Friction Comp.","912":"DBW Spring Comp.","913":"AE/DE TPS Equiv. Load In","914":"AE/DE TPS Equiv. Load Out","915":"DBW A Status","916":"DBW A Sens. Status","917":"DBW A Calc. Pedal Pos.","918":"DBW A PWM Duty","919":"DBW A P Comp.","920":"DBW A I Comp","921":"DBW A D Comp","922":"DBW A Target TPPS Err.","923":"DBW A Target TPPS","924":"DBW A Throttle Pos. 1","925":"DBW A Throttle Pos. 2","926":"DBW A Pedal Pos. 1","927":"DBW A Pedal Pos. 2","928":"DBW A Pedal Pos. Final","929":"DBW Duty Batt. Trim","930":"AC Status","940":"VSS Speed - Driven","941":"VSS Gear","942":"VSS Calc. Speed","944":"VSS Speed - Undriven","950":"Overrun Status","960":"VICS Status","965":"EVAP Status","970":"Inj. Cyl. Trim 1","971":"Inj. Cyl. Trim 2","972":"Inj. Cyl. Trim 3","973":"Inj. Cyl. Trim 4","974":"Inj. Cyl. Trim 5","975":"Inj. Cyl. Trim 6","976":"Inj. Cyl. Trim 7","977":"Inj. Cyl. Trim 8","980":"Launch Ctrl. Status","981":"ALS Status","982":"Clutch SW Status","983":"Launch Ctrl. Table Inj. Trim","984":"Launch Ctrl. Table Ign. Add","985":"Launch Ctrl. RPM Limit","990":"VVT A Status","991":"VVT A Duty","992":"VVT A Cam Curr. Adv.","993":"VVT A Cam Target Adv.","994":"VVT A P Comp.","995":"VVT A I Comp.","1000":"Sel. Map Boost","1001":"Sel. Map Ign.","1002":"Sel. Map Inj.","1003":"Sw. Boost OL Duty 1","1004":"Sw. Boost  OL Duty 2","1005":"Sw. Boost  CL Target 1","1006":"Sw. Boost  CL Target 2","1007":"Sw. Ign. Adv. Base 1","1008":"Sw. Ign. Adv. Base 2","1009":"Sw. Inj. VE Base 1","1010":"Sw. Inj. VE Base 2","1015":"DL Status","1016":"DL - Seconds left in log","1017":"DL - Switch status","1018":"DL - Entries In Log","1024":"Ign. Adv. Final","1025":"Ign. Dwell Final","1026":"Inj. Angle Final","1027":"Inj. Pri. PW Final","1049":"VVT B Status","1050":"VVT B Duty","1051":"VVT B Cam Curr. Adv.","1052":"VVT B Cam Target Adv.","1053":"VVT B P Comp.","1054":"VVT B I Comp.","1055":"VVT Table 1 Target Adv.","1056":"VVT Table 2 Target Adv.","2000":"Crank IRQs","2001":"Cam A IRQs","2002":"Debug 1","2003":"Debug 2","2004":"Debug 3","2005":"Debug 4","2006":"Inj. Max Duty Cnt.","2007":"Trigger - Filtered IRQs","2008":"Cam B IRQs","2011":"Debug 5","2012":"Runtime","2013":"Last Reset Cause","2020":"CAN Status","2021":"CAN TXd Count","2022":"CAN RXd Count","2023":"CAN CLT Duty","2050":"Btn 1 Raw","2051":"Btn 1 Val","2052":"Btn 2 Raw","2053":"Btn 2 Val","2054":"Btn 3 Raw","2055":"Btn 3 Val","2060":"Ana V1 Read","2061":"Ana V2 Read","2062":"Ana V3 Read","2063":"Ana V4 Read","2064":"Ana V5 Read","2065":"Ana V6 Read","2066":"Ana V7 Read","2067":"Ana T1 Read","2068":"Ana T2 Read","2069":"Ana T3 Read","2070":"Ana T4 Read","2080":"GPT 3D 1 Inp. Link 1","2081":"GPT 3D 1 Inp. Link 2","2082":"GPT 3D 2 Inp. Link 1","2083":"GPT 3D 2 Inp. Link 2","2084":"GPT 3D 3 Inp. Link 1","2085":"GPT 3D 3 Inp. Link 2","2086":"GPT 2D 1 Inp. Link","2087":"GPT 2D 2 Inp. Link","2088":"GPT 2D 3 Inp. Link","2089":"GPT 3D 1 Out Link","2090":"GPT 3D 2 Out Link","2091":"GPT 3D 3 Out Link","2092":"GPT 2D 1 Out Link","2093":"GPT 2D 2 Out Link","2094":"GPT 2D 3 Out Link","2095":"Inj. PW GPT Trim","2096":"Lambda Target AFR GPT Trim","2097":"Ign. Adv. GPT Add","2098":"Boost CL GPT Trim","2099":"GPT Dash Chan 1","2100":"Lim. GPT RPM","2101":"Idle GPT PWM Add.","2105":"GPT PWM 1 Duty","2106":"GPT PWM 2 Duty","2107":"GPT PWM 3 Duty","2108":"GPT PWM 4 Duty","2109":"GPT PWM 5 Duty","2110":"GPT PWM 6 Duty","2115":"GPT Data Out 1","2116":"GPT Data Out 2","2150":"Int. WB Status","2151":"Int. WB Heater Status","2152":"Int. WB Sensor Status","2153":"Int. WB Target UR Raw","2154":"Int. WB UR Raw","2155":"Int. WB HTR Drive","2156":"Int. WB UA Raw","2157":"Int. WB HTR P Comp.","2158":"Int. WB HTR I Comp.","2159":"Int. WB HTR D Comp.","2160":"Int. WB Lambda","2161":"Int. WB AFR","2180":"Oil Pump FB Raw","2181":"Oil Pump FB Perc","2182":"Oil Pump Pos Cnt.","2183":"Oil Pump Req Pos","2190":"CLT Out Delay","2220":"RTC Status","2221":"RTC Day","2222":"RTC Month","2223":"RTC Year","2224":"RTC Hour","2225":"RTC Minutes","2226":"RTC Seconds","2230":"EGT 1 Status","2232":"EG Temp 1","2240":"Master Relay Status","2245":"Traction Ctrl. Status","2246":"Traction Ctrl. Disable SW Status","2247":"Traction Ctrl. Table Acc. Slip.","2248":"Traction Ctrl. Acc. Slip. Mult.","2249":"Traction Ctrl. Inj. Cut Perc.","2250":"Traction Ctrl. Ign. Cut Perc.","2251":"Traction Ctrl. Acc. Slip.","2252":"Traction Ctrl. Curr. Slip.","2253":"Traction Ctrl. P Comp.","2254":"Traction Ctrl. I Comp.","2255":"Traction Ctrl. D Comp.","2260":"EPS: Generic Status","2261":"EPS: Override SW Status","2270":"EPS Oil Temp Status","2271":"EPS Oil Press Status","2272":"EPS Oil Press. Limit","2275":"EPS Fuel Press Status","2280":"EPS EGT Status","2285":"EPS Lambda Status","2290":"GS: Load Cell Ana Raw","2291":"Load Cell Ana","2292":"GS Status","2293":"GS SW Status","2294":"GS Inj Trim","2295":"GS Ign. Add","2296":"GS Cut Perc.","2297":"GS Cut Dur","2298":"GS Re-Add Dur","2299":"GS Table Inj Trim","2300":"GS Table Ign. Add","2320":"Crank Pin State","2321":"Cam A Pin State","2322":"Dig In 1 Pin State","2323":"Dig In 2 Pin State","2324":"Dig In 3 Pin State","2325":"Dig In 4 Pin State","2326":"Dig In 5 Pin State","2327":"Dig In 6 Pin State","2328":"Dig In 6 Pin State","3000":"Dummy"};
// MEITE definition for ME442-V2B-PNP v62 (fw 4.2.1): id → [name, unit, data type, unit types, state texts]
const DEFS = {"1":["RPM","","","",0],"2":["Sync status","","","",{"0":"Not Sync'd","1":"Crank Sync","2":"Full"}],"3":["Lost sync count","","","",0],"4":["Injector duty","%","","",0],"5":["MAP Raw","","ADCRaw","Raw,Volt",0],"6":["MAP","","","KPa,PSI",0],"7":["TPS Raw","","ADCRaw","Raw,Volt",0],"8":["TPS","%","","",0],"9":["Primary Load","%","","",0],"10":["Secondary Load","%","","",0],"11":["O2 Raw","","ADCRaw","Raw,Volt",0],"12":["O2 Val","V","","",0],"13":["Coolant Temp. Raw","","ADCRaw","Raw,Volt,Ohm",0],"14":["Coolant Temp.","","","Celsius,Fahrenheit",0],"15":["Intake Air Temp. Raw","","ADCRaw","Raw,Volt,Ohm",0],"16":["Intake Air Temp.","","","Celsius,Fahrenheit",0],"17":["Battery Voltage Raw","","ADCRaw","Raw,Volt",0],"18":["Battery Voltage","V","","",0],"19":["Analog Spare Raw 1","","ADCRaw","Raw,Volt",0],"20":["Analog Spare 1","","","",0],"21":["Analog Spare Raw 2","","ADCRaw","Raw,Volt",0],"22":["Analog Spare 2","","","",0],"23":["DBW A Pedal Pos Raw 1","","ADCRaw","Raw,Volt",0],"24":["DBW A Pedal Pos Raw 2","","ADCRaw","Raw,Volt",0],"25":["DBW A Throttle Pos Raw 1","","ADCRaw","Raw,Volt",0],"26":["DBW A Throttle Pos Raw 2","","ADCRaw","Raw,Volt",0],"28":["Oil Temp. Raw","","ADCRaw","Raw,Volt,Ohm",0],"29":["Oil Temp.","","","Celsius,Fahrenheit",0],"30":["Oil Press. Raw","","ADCRaw","Raw,Volt",0],"31":["Oil Press.","","","KPa,PSI",0],"32":["AE Delta","%/sec","","",0],"33":["Idle RPM Error","","","",0],"34":["Airflow Est.","g/s","","",0],"35":["Fuelfow Est.","L/hr","","",0],"36":["Fuel Press. Raw","","ADCRaw","Raw,Volt",0],"37":["Fuel Press.","","","KPa,PSI",0],"40":["CAM A Sync Status","","","",{"0":"Not Sync'd","1":"Sync'd","2":"Not Used"}],"41":["CAM B Sync Status","","","",{"0":"Not Sync'd","1":"Sync'd","2":"Not Used"}],"42":["CAM C Sync Status","","","",{"0":"Not Sync'd","1":"Sync'd","2":"Not Used"}],"43":["CAM D Sync Status","","","",{"0":"Not Sync'd","1":"Sync'd","2":"Not Used"}],"50":["Water Injection Status","","","",{"0":"Off","1":"On"}],"512":["Ign. Dwell Base Out","ms","","",0],"530":["Ign. Adv. Base Out.","°","","",0],"531":["Ign. Adv. Add. Base Out.","°","","",0],"532":["Ign. Adv. Knock Add","","","",0],"533":["Ign. Adv. CLT Add","","","",0],"534":["Ign. Adv. IAT Add","","","",0],"535":["Ign. Adv. Sec. Load Trim","","TrimModPercent","",0],"536":["Ign. Adv. Limiter Add","","","",0],"537":["Ign. Adv. ALS Add","","","",0],"538":["Ign. Adv. AC Add","°","","",0],"539":["Ign. Adv. Spark Scatter Add","°","","",0],"540":["Ign. Adv. Trailing Spark Delay","°","","",0],"541":["Ign. Adv. LC Add","°","","",0],"551":["Inj. Pri. Start Angle","°","","",0],"552":["Sec. Inj. Start Angle","°","","",0],"570":["Sec. Inj. Dead Time","ms","","",0],"571":["Sec. Inj. Perc","%","","",0],"572":["Sec. Inj. Duty","%","","",0],"573":["Sec. Inj. PW","ms","","",0],"581":["Inj. Target AFR","","","",0],"582":["Inj. Base VE Out.","%","","",0],"583":["Inj. Add Base VE Out.","%","","",0],"584":["Inj. AE VE Added","%","","",0],"585":["Inj. VE Total","%","","",0],"586":["Inj. Base PW","ms","","",0],"587":["Inj. CLT Trim","","TrimModPercent","",0],"588":["Inj. IAT Trim","","TrimModPercent","",0],"589":["Inj. Idle Trim","","TrimModPercent","",0],"590":["Inj. Sec. Load Trim","","TrimModPercent","",0],"591":["Inj. Knock Trim","","TrimModPercent","",0],"592":["Inj. Cranking Trim","","TrimModPercent","",0],"593":["Inj. ASE Trim","","TrimModPercent","",0],"594":["Inj. Limiter Trim","","TrimModPercent","",0],"595":["Inj. Lambda Trim","","TrimModPercent","",0],"596":["Inj. Overrun Trim","","TrimModPercent","",0],"597":["Inj. Dead Time","ms","","",0],"598":["Inj. INT IAT Trim","","TrimModPercent","",0],"599":["Inj. AC Trim","","TrimModPercent","",0],"580":["Inj. LC Trim","","TrimModPercent","",0],"600":["Start. Inj. Crank Trim","","TrimModPercent","",0],"601":["Start. Inj. ASE Trim","","TrimModPercent","",0],"602":["Start. Inj. ASE Decay Time","s","","",0],"603":["Start. Inj. ASE Decay Time Left","s","","",0],"604":["Start. Inj. Priming Pulse","ms","","",0],"620":["AE Raw Trim","","","",0],"621":["AE RPM Clamp Trim","","","",0],"622":["AE VE Trim","","","",0],"623":["AE Captured Delta","","","",0],"624":["AE CLT Trim","","","",0],"625":["AE MAP Delta","","","",0],"626":["AE TPS Delta","","","",0],"630":["Lim. Table RPM","","","",0],"631":["Lim. Hard RPM Curr.","","","",0],"632":["Lim. Ign. Cut Perc.","","Percent","",0],"633":["Lim. Inj. Cut Perc.","","Percent","",0],"635":["Pri. Fan Status","","","",{"0":"Off","1":"Timer Delay","2":"On"}],"636":["Sec. Fan Status","","","",{"0":"Off","1":"Timer Delay","2":"On"}],"650":["Idle Ign. Adv. Spark Scatter","°","","",0],"651":["Idle OL Duty","%","","",0],"652":["Idle Target RPM","","","",0],"653":["Idle Status","","","",{"0":"Inactive - Eng Stopped","1":"Idle - Cranking","2":"Idle - CL-Delay","3":"Idle - Hi Hold","4":"Idle - Hi Taper","5":"Idle - Normal","6":"Outside Idle Zone","7":"Idle - Manual Duty"}],"654":["Idle PWM Duty","%","","",0],"655":["Idle P Comp.","","","",0],"656":["Idle I Comp.","","","",0],"657":["Idle D Comp.","","","",0],"658":["Idle Target RPM Err.","","","",0],"659":["Idle Batt. V Duty Trim","","TrimModPercent","",0],"660":["Extra Idle Load SW Status","","","",{"0":"Off","1":"On"}],"661":["Idle Stepper Pos.","","","",0],"700":["Knock Acc. Lvl. Raw","","","",0],"701":["Knock CLT Scaling","","","",0],"702":["Knock Acc. Lvl.","","","",0],"703":["Knock Lvl. Rel.","","","",0],"704":["Knock Reading Raw","","","",0],"705":["Knock Status","","","",{"0":"Disabled","1":"No Knock","2":"Outside RPM","3":"Max Retard Ign.","4":"Retarding Ign.","5":"Advancing Ign.","6":"DSP Error"}],"706":["Knock Cyl 1 Window Start","","","",0],"707":["Knock Reading Peak","","","",0],"708":["Knock Events Count","","","",0],"709":["Knock Cyl 1 Peak","","","",0],"710":["Knock Cyl 2 Peak","","","",0],"711":["Knock Cyl 3 Peak","","","",0],"712":["Knock Cyl 4 Peak","","","",0],"713":["Knock Cyl 5 Peak","","","",0],"714":["Knock Cyl 6 Peak","","","",0],"715":["Knock Cyl 7 Peak","","","",0],"716":["Knock Cyl 8 Peak","","","",0],"717":["Knock Cyl 1 Ev. Cnt","","","",0],"718":["Knock Cyl 2 Ev. Cnt","","","",0],"719":["Knock Cyl 3 Ev. Cnt","","","",0],"720":["Knock Cyl 4 Ev. Cnt","","","",0],"721":["Knock Cyl 5 Ev. Cnt","","","",0],"722":["Knock Cyl 6 Ev. Cnt","","","",0],"723":["Knock Cyl 7 Ev. Cnt","","","",0],"724":["Knock Cyl 8 Ev. Cnt","","","",0],"750":["Boost OL Duty","%","","",0],"751":["Boost Target MAP","","","KPa,PSI",0],"752":["Boost CL Init Duty","%","","",0],"753":["Boost Status","","","",{"0":"Inactive","1":"Active","2":"Inactive - Overboost"}],"754":["Boost Final Duty","%","","",0],"755":["Boost P Comp.","","","",0],"756":["Boost I Comp.","","","",0],"757":["Boost D Comp.","","","",0],"758":["Boost Target MAP Err.","","","KPa,PSI",0],"759":["Boost Target Gear Limit","","","KPa,PSI",0],"800":["Alt. Ctrl. Status","","","",{"0":"Inactive","1":"Pre-Charge Mode","2":"Charge Mode","3":"Run Mode","4":"Overvoltage"}],"801":["Alt. Ctrl. Duty","%","","",0],"802":["Alt. P Comp.","","","",0],"803":["Alt. I Comp.","","","",0],"820":["Ethanol Content","%","","",0],"821":["Fuel Temperature","","","Celsius,Fahrenheit",0],"822":["Flex Fuel - Base Comp.","%","","",0],"823":["Flex Fuel - Flex Comp.","%","","",0],"830":["Main - Base VE","%","","",0],"831":["Main - Target AFR","","","",0],"832":["Main - Base Ign. Adv","°","","",0],"833":["Main - Boost OL Duty","%","","",0],"834":["Main - Boost CL Target MAP","","","KPa,PSI",0],"835":["Main - Primming Pulse","ms","","",0],"836":["Main - Cranking Trim","","TrimModPercent","",0],"837":["Main - Idle OL Duty","%","","",0],"838":["Main - ASE Trim","","TrimModPercent","",0],"840":["Flex - Base VE","%","","",0],"841":["Flex - Target AFR","","","",0],"842":["Flex - Base Ign. Adv","°","","",0],"843":["Flex - Boost OL Duty","%","","",0],"844":["Flex - Boost CL Target MAP","","","KPa,PSI",0],"845":["Flex - Primming Pulse","ms","","",0],"846":["Flex - Cranking Trim","","TrimModPercent","",0],"847":["Flex - Idle OL Duty","%","","",0],"848":["Flex - ASE Trim","","TrimModPercent","",0],"900":["Lambda Ext. AFR","","","",0],"901":["Lambda AFR Err. 1","","","",0],"909":["Lambda AFR Err. 2","","","",0],"902":["Lambda WB LTT Table Trim","","TrimModPercent","",0],"910":["Lambda WB LTT RT Trim","","TrimModPercent","",0],"903":["Lambda Status","","","",{"0":"Disabled","1":"Eng Stopped","2":"Warmup","3":"Out of bounds - TPS","4":"Out of bounds - CLT","5":"Out of bounds - RPM","6":"Out of bounds - MAP","7":"Out of bounds - Delta","8":"Out of bounds - AE Active","9":"Out of bounds - ASE Active","10":"Out of bounds - AC Mult Active","11":"NB - Wrong AFR","12":"NB - Sensor Error","13":"NB - Stoich","14":"NB - Trimming","15":"WB - Sensor Error","16":"WB - RT Trimming","17":"WB - LTT Trimming"}],"904":["Lambda LTT Status","","","",{"0":"Inactive","1":"Active","2":"Passive - Table Only"}],"905":["Lambda LTT Conf. Lvl.","","","",0],"906":["Lambda LTT Store Tmr.","s","","",0],"907":["Lambda Curr AFR 1","","","",0],"908":["Lambda Curr AFR 2","","","",0],"911":["DBW Friction Comp.","","","",0],"912":["DBW Spring Comp.","","","",0],"913":["AE TPS Equiv. Load In","","","",0],"914":["AE TPS Equiv. Load Out","","","",0],"915":["DBW A Status","","","",{"0":"Off","1":"Manual Duty","2":"Closed Loop","3":"Failsafe"}],"916":["DBW A Sens. Status","","","",{"0":"OK","1":"Pedal Pos. Fail","2":"Throttle Plate Pos. Fail"}],"917":["DBW A Calc. Pedal Pos.","%","","",0],"918":["DBW A PWM Duty","%","","",0],"919":["DBW A P Comp.","","","",0],"920":["DBW A I Comp","","","",0],"921":["DBW A D Comp","","","",0],"922":["DBW A Target TPPS Err.","%","","",0],"923":["DBW A Target TPPS","%","","",0],"924":["DBW A Throttle Pos. 1","%","","",0],"925":["DBW A Throttle Pos. 2","%","","",0],"926":["DBW A Pedal Pos. 1","%","","",0],"927":["DBW A Pedal Pos. 2","%","","",0],"928":["DBW A Pedal Pos. Final","%","","",0],"929":["DBW Duty Batt. Trim","","TrimModPercent","",0],"930":["AC Status","","","",{"0":"Inactive","1":"Ramp Up Idle","2":"Inactive - TPS/CLT","3":"Active"}],"940":["VSS Speed","","","",0],"941":["VSS Gear","","","",0],"942":["VSS Calc. Speed","","","",0],"950":["Overrun Status","","","",{"0":"Inactive","1":"Init delay","2":"Cutting","3":"Overrun - Hold","4":"Returning","5":"Fuel Add"}],"960":["VICS Status","","","",{"0":"Off","1":"On"}],"965":["EVAP Status","","","",{"0":"Off","1":"On"}],"970":["Inj. Cyl. Trim 1","","TrimModPercent","",0],"971":["Inj. Cyl. Trim 2","","TrimModPercent","",0],"972":["Inj. Cyl. Trim 3","","TrimModPercent","",0],"973":["Inj. Cyl. Trim 4","","TrimModPercent","",0],"974":["Inj. Cyl. Trim 5","","TrimModPercent","",0],"975":["Inj. Cyl. Trim 6","","TrimModPercent","",0],"976":["Inj. Cyl. Trim 7","","TrimModPercent","",0],"977":["Inj. Cyl. Trim 8","","TrimModPercent","",0],"980":["Launch Ctrl. Status","","","",{"0":"Off","1":"Arming","2":"Limiting"}],"981":["ALS Status","","","",{"0":"Off","1":"On"}],"982":["Clutch SW Status","","","",{"0":"Off","1":"On"}],"983":["Launch Ctrl. Table Inj. Trim","","","",0],"984":["Launch Ctrl. Table Ign. Add","°","","",0],"985":["Launch Ctrl. RPM Limit","","","",0],"990":["VVT A Status","","","",{"0":"Inactive","1":"Active"}],"991":["VVT A Duty","","","",0],"992":["VVT A Cam Curr. Adv.","°","","",0],"993":["VVT A Cam Target Adv.","°","","",0],"994":["VVT A P Comp.","","","",0],"995":["VVT A I Comp.","","","",0],"1049":["VVT B Status","","","",{"0":"Inactive","1":"Active"}],"1050":["VVT B Duty","","","",0],"1051":["VVT B Cam Curr. Adv.","°","","",0],"1052":["VVT B Cam Target Adv.","°","","",0],"1053":["VVT B P Comp.","","","",0],"1054":["VVT B I Comp.","","","",0],"1055":["VVT Table 1 Target Adv.","°","","",0],"1056":["VVT Table 2 Target Adv.","°","","",0],"1000":["Sel. Map Boost","","","",{"1":"Primary(1)","2":"Secondary(2)"}],"1001":["Sel. Map Ign.","","","",{"1":"Primary(1)","2":"Secondary(2)"}],"1002":["Sel. Map Inj.","","","",{"1":"Primary(1)","2":"Secondary(2)"}],"1003":["Sw. Boost OL Duty 1","%","","",0],"1004":["Sw. Boost  OL Duty 2","%","","",0],"1005":["Sw. Boost  CL Target 1","","","KPa,PSI",0],"1006":["Sw. Boost  CL Target 2","","","KPa,PSI",0],"1007":["Sw. Ign. Adv. Base 1","","","",0],"1008":["Sw. Ign. Adv. Base 2","","","",0],"1009":["Sw. Inj. VE Base 1","%","","",0],"1010":["Sw. Inj. VE Base 2","%","","",0],"1015":["DL Status","","","",{"0":"Not init/Error","1":"Idle","2":"Logging","3":"Error - Card","4":"Error - Other","5":"Card not formatted","6":"Formatting. This can take several minutes.","7":"Format Done. Please cycle power to the ECU."}],"1016":["DL - Seconds left in log","s","","",0],"1017":["DL - Switch status","","","",{"0":"Off","1":"On"}],"1018":["DL - Entries In Log","s","","",0],"1024":["Ign. Adv. Final","°","","",0],"1025":["Ign. Dwell Final","ms","","",0],"1026":["Inj. Angle Final","°","","",0],"1027":["Inj. Pri. PW Final","ms","","",0],"2000":["Crank IRQs","","","",0],"2001":["Cam A IRQs","","","",0],"2008":["Cam B IRQs","","","",0],"2002":["Debug 1","","","",0],"2003":["Debug 2","","","",0],"2004":["Debug 3","","","",0],"2005":["Debug 4","","","",0],"2006":["Inj. Max Duty Cnt.","","","",0],"2007":["Trigger - Filtered IRQs","","","",0],"2020":["CAN Status","","","",{"0":"Inactive","1":"Active"}],"2021":["CAN TXd Count","","","",0],"2022":["CAN RXd Count","","","",0],"2023":["CAN CLT Duty","","","",0],"2050":["Btn 1 Raw","","ADCRaw","Raw,Volt",0],"2051":["Btn 1 Val","","","",{"0":"Off","1":"On"}],"2052":["Btn 2 Raw","","ADCRaw","Raw,Volt",0],"2053":["Btn 2 Val","","","",{"0":"Off","1":"On"}],"2054":["Btn 3 Raw","","ADCRaw","Raw,Volt",0],"2055":["Btn 3 Val","","","",{"0":"Off","1":"On"}],"2080":["GPT 3D 1 Inp. Link 1","","","",0],"2081":["GPT 3D 1 Inp. Link 2","","","",0],"2082":["GPT 3D 2 Inp. Link 1","","","",0],"2083":["GPT 3D 2 Inp. Link 2","","","",0],"2084":["GPT 3D 3 Inp. Link 1","","","",0],"2085":["GPT 3D 3 Inp. Link 2","","","",0],"2086":["GPT 2D 1 Inp. Link","","","",0],"2087":["GPT 2D 2 Inp. Link","","","",0],"2088":["GPT 2D 3 Inp. Link","","","",0],"2089":["GPT 3D 1 Out Link","","","",0],"2090":["GPT 3D 2 Out Link","","","",0],"2091":["GPT 3D 3 Out Link","","","",0],"2092":["GPT 2D 1 Out Link","","","",0],"2093":["GPT 2D 2 Out Link","","","",0],"2094":["GPT 2D 3 Out Link","","","",0],"2095":["Inj. PW GPT Trim","","","",0],"2096":["Lambda Target AFR GPT Trim","","","",0],"2097":["Ign. Adv. GPT Add","","","",0],"2098":["Boost CL GPT Trim","","","",0],"2099":["GPT Dash Chan 1","","","",0],"2100":["Lim. GPT RPM","","","",0],"2101":["Idle GPT PWM Add.","%","","",0],"2105":["GPT PWM 1 Duty","","","",0],"2106":["GPT PWM 2 Duty","","","",0],"2107":["GPT PWM 3 Duty","","","",0],"2108":["GPT PWM 4 Duty","","","",0],"2109":["GPT PWM 5 Duty","","","",0],"2110":["GPT PWM 6 Duty","","","",0],"2115":["GPT Data Out 1","","","",0],"2116":["GPT Data Out 2","","","",0],"2150":["Int. WB Status","","","",{"0":"Eng. Off","1":"Water Cond. Delay","2":"Warm-Up","3":"Running","4":"Error - Sensor/Heater/IC"}],"2151":["Int. WB Heater Status","","","",{"0":"Err - GND Short Circuit","1":"Err - Open Circuit","2":"Err - Batt. Short Circuit","3":"OK"}],"2152":["Int. WB Sensor Status","","","",{"0":"Err - GND Short Circuit","1":"Err - Low Batt.","2":"Err - Bat Short Circuit","3":"OK"}],"2153":["Int. WB Target UR Raw","","","Raw,Volt",0],"2154":["Int. WB UR Raw","","","Raw,Volt",0],"2155":["Int. WB HTR Drive","mV","","",0],"2156":["Int. WB UA Raw","","","Raw,Volt",0],"2157":["Int. WB HTR P Comp.","","","",0],"2158":["Int. WB HTR I Comp.","","","",0],"2159":["Int. WB HTR D Comp.","","","",0],"2160":["Int. WB Lambda","","","",0],"2161":["Int. WB AFR","","","",0],"2180":["Oil Pump FB Raw","","ADCRaw","",0],"2181":["Oil Pump FB Perc","%","","",0],"2182":["Oil Pump Pos Cnt.","","","",0],"2183":["Oil Pump Req Pos","%","","",0],"2190":["CLT Out Delay","ms","","",0],"2220":["RTC Status","","","",{"0":"Err - Not Init","1":"Running"}],"2221":["RTC Day","","","",0],"2222":["RTC Month","","","",0],"2223":["RTC Year","","","",0],"2224":["RTC Hour","","","",0],"2225":["RTC Minutes","","","",0],"2226":["RTC Seconds","","","",0],"2230":["EGT 1 Status","","","",{"0":"Disabled","1":"Comms. Error","2":"Thermocouple Not Connected","3":"OK"}],"2232":["EG Temp 1","","","Celsius,Fahrenheit",0],"2240":["Master Relay Status","","","",{"0":"Inactive","1":"Active"}],"2260":["EPS: Generic Status","","","",{"0":"Disabled","1":"Overridden","2":"No Events","3":"Events Active"}],"2261":["EPS: Override SW Status","","","",{"0":"Off","1":"On"}],"2270":["EPS Oil Temp Status","","","",{"0":"Disabled","1":"Engine Off","2":"Eng. Start Delay","3":"Trigger Delay","4":"Triggered","5":"Not Triggered"}],"2271":["EPS Oil Press Status","","","",{"0":"Disabled","1":"Engine Off","2":"Eng. Start Delay","3":"Trigger Delay","4":"Triggered","5":"Not Triggered"}],"2272":["EPS Oil Press. Limit","","","KPa,PSI",0],"2275":["EPS Fuel Press Status","","","",{"0":"Disabled","1":"Engine Off","2":"Trigger Delay","3":"Triggered","4":"Not Triggered"}],"2280":["EPS EGT Status","","","",{"0":"Disabled","1":"Engine Off","2":"Trigger Delay","3":"Triggered","4":"Not Triggered"}],"2285":["EPS Lambda Status","","","",{"0":"Disabled","1":"Outside Conditions","2":"Trigger Delay","3":"Triggered","4":"Not Triggered"}],"2290":["GS: Load Cell Ana Raw","","ADCRaw","Raw,Volt",0],"2291":["Load Cell Ana","V","","",0],"2292":["GS Status","","","",{"0":"Off","1":"Arming","2":"Introd. Cut","3":"Cutting","4":"Re-add"}],"2293":["GS SW Status","","","",{"0":"Off","1":"On","2":"Down","3":"Up"}],"2294":["GS Inj Trim","","TrimModPercent","",0],"2295":["GS Ign. Add","°","","",0],"2296":["GS Cut Perc.","%","","",0],"2297":["GS Cut Dur","ms","","",0],"2298":["GS Re-Add Dur","ms","","",0],"2299":["GS Table Inj Trim","","TrimModPercent","",0],"2300":["GS Table Ign. Add","°","","",0],"3000":["Dummy","","ADCRaw","",0]};
for (const id in DEFS) NAMES[id] = DEFS[id][0];
const DEF_BY_NAME = {}; for (const id in DEFS) DEF_BY_NAME[DEFS[id][0]] = DEFS[id];
const ALIAS = { 'VSS Speed - Driven': 'VSS Speed', 'VSS Speed': 'VSS Speed - Driven' };
const defOf = (name, id) => (id !== null && id !== undefined && DEFS[id]) || DEF_BY_NAME[name] || null;

// ── Protocol constants ──────────────────────────────────────────────────────
const SYNC0 = 0x4D, SYNC1 = 0x45, T_REQ = 0x00, T_RESP = 0x0F, MAX_PAYLOAD = 8192;
const TYPE_INFO = {0:{n:'float32',s:4},1:{n:'int16',s:2},2:{n:'uint16',s:2},3:{n:'int8',s:1},4:{n:'uint8',s:1},5:{n:'bool',s:1}};
const CLASS_NAMES = ['Reporting','Tables','Drivers','DataLinks','Sys','FW Update','DataLog','TriggerLogger','DBW'];
const CMD_NAMES = {
  0:['SendReport','SendAck','SetState','SetSpecialCfg'],
  1:['SetTable','GetTable','EnableTable','DisableTable','SetDataAtOffsets','GetDataAtOffset','StoreNVM','SetTableReporting'],
  2:['SetDriver','GetDriver','StoreNVM'],
  4:['GetEcuInfo','GetHash','SetRTC','FactoryReset','PWLockSetState','PWLockGetState','RaceUnlock'],
  5:['StartFwUpdate','RegionInfoGet','DataGet','StatusReport','EnterBL'],
  6:['IsSupported','GetConfig','SetConfig','Start','Stop','GetLogs','GetLogDetail','GetLogRegion','EraseLog','FormatMemory'],
  7:['IsSupported','SetState','Report'], 8:['SetDBWDuty']};
const STATUS_NAMES = {0:'Success',1:'Failure',2:'Invalid parameter',3:'Unsupported',4:'Insufficient memory',5:'Failed CRC',6:'Failed flash write',7:'Feature locked',8:'Busy'};
const C_REP = 0, C_TAB = 1, C_SYS = 4, TAB_SET = 0, TAB_GET = 1, TAB_STORE = 6;
// What may be transmitted. Reads are always allowed; SetTable only while writes are armed;
// StoreInNVM only inside a confirmed burn. Nothing else (no SetDataAtOffsets, no Enable/Disable, no firmware commands).
const TX = {
  base: new Set([`${T_REQ}:${C_SYS}:0`, `${T_REQ}:${C_REP}:2`, `${T_RESP}:${C_REP}:1`, `${T_REQ}:${C_TAB}:${TAB_GET}`]),
  armed: false, burning: false,
  allows(type, cls, cmd){
    const k = `${type}:${cls}:${cmd}`;
    if (this.base.has(k)) return true;
    if (k === `${T_REQ}:${C_TAB}:${TAB_SET}`) return this.armed;
    if (k === `${T_REQ}:${C_TAB}:${TAB_STORE}`) return this.armed && this.burning;
    return false;
  }
};
const u16 = v => Uint8Array.of(v & 255, (v >> 8) & 255);

function crc16(b, s, e){ let a = 0, c = 0; for (let i = s; i < e; i++){ a += b[i]; if (a >= 255) a -= 255; c += a; if (c >= 255) c -= 255; } return (c << 8) | a; }
function buildFrame(type, cls, cmd, payload){
  payload = payload || new Uint8Array(0);
  const n = payload.length, f = new Uint8Array(9 + n);
  f[0]=SYNC0; f[1]=SYNC1; f[2]=n & 255; f[3]=n >> 8; f[4]=type; f[5]=cls; f[6]=cmd; f.set(payload, 7);
  const c = crc16(f, 4, 7 + n); f[7+n] = c & 255; f[8+n] = c >> 8; return f;
}
const hex2 = v => v.toString(16).padStart(2,'0').toUpperCase();
const hexs = (b, s=0, e=b.length) => { const o = []; for (let i = s; i < e; i++) o.push(hex2(b[i])); return o.join(' '); };
function frameName(f){
  const c = CLASS_NAMES[f[5]] || ('Class ' + f[5]), k = (CMD_NAMES[f[5]] && CMD_NAMES[f[5]][f[6]]) || ('Cmd ' + f[6]);
  return (f[4] === T_RESP ? 'Resp' : 'Req') + ' · ' + c + ' / ' + k;
}
class FrameParser {
  constructor(onFrame){ this.buf = new Uint8Array(1 << 16); this.len = 0; this.onFrame = onFrame; this.frames = 0; this.bad = 0; this.junk = 0; }
  push(chunk, t){
    if (this.len + chunk.length > this.buf.length){ const nb = new Uint8Array(Math.max(this.buf.length * 2, this.len + chunk.length)); nb.set(this.buf.subarray(0, this.len)); this.buf = nb; }
    this.buf.set(chunk, this.len); this.len += chunk.length;
    const b = this.buf; let p = 0;
    for(;;){
      while (p + 1 < this.len && !(b[p] === SYNC0 && b[p+1] === SYNC1)){ p++; this.junk++; }
      if (p + 9 > this.len) break;
      const n = b[p+2] | (b[p+3] << 8);
      if (n > MAX_PAYLOAD || (b[p+4] !== T_REQ && b[p+4] !== T_RESP)){ p++; this.junk++; continue; }
      if (p + 9 + n > this.len) break;
      if ((b[p+7+n] | (b[p+8+n] << 8)) !== crc16(b, p+4, p+7+n)){ this.bad++; p++; continue; }
      const frame = b.slice(p, p + 9 + n); this.frames++; p += 9 + n;
      try { this.onFrame(frame, t); } catch(e){ console.error('[ME442] frame handler', e); }
    }
    if (p > 0){ b.copyWithin(0, p, this.len); this.len -= p; }
  }
}

// ── Channels: kinds, units, conversions, state labels ───────────────────────
const nameFor = id => NAMES[id] || ('ID ' + id);
function inferKind(n, id){
  // channels this app computes (also when they come back from a CSV): their own kind
  const Dv = typeof derivedKind === 'function' ? derivedKind(n) : null; if (Dv) return Dv;
  const D = defOf(n, id);
  if (D){
    const [, u, dt, ut, tv] = D;
    if (tv) return 'state';
    if (dt === 'TrimModPercent') return 'trim';
    if (dt === 'ADCRaw' || /Raw/.test(ut)) return 'raw';
    if (dt === 'Percent') return 'frac';
    if (/Celsius/.test(ut)) return 'temp';
    if (/KPa/.test(ut)) return 'press';
    if (u === '%') return 'pct'; if (u === '°') return 'deg'; if (u === 'ms') return 'ms'; if (u === 'V') return 'volt';
  }
  if (/\bRaw\b/i.test(n)) return 'raw';
  if (/Status|Switch status|\bSW\b|\bGear\b|\bMode\b|Sel\. Map/i.test(n)) return 'state';
  if (/count\b|Cnt\.?$|Ev\. Cnt/i.test(n)) return 'count';
  if (/Trim/.test(n) && !/^Ign/.test(n)) return 'trim';
  if (/Temp|\bEGT\b|Temperature/i.test(n)) return 'temp';
  if (/\bRPM\b/.test(n)) return 'rpm';
  if (/AFR/.test(n)) return 'afr';
  if (/Lambda$/.test(n)) return 'lambda';
  if (/\bMAP\b|Press\.|Press\b|Baro/.test(n)) return 'press';
  if (/Speed/.test(n)) return 'speed';
  if (/Voltage|Batt\. V\b/.test(n)) return 'volt';
  if (/Ign\. Adv|Angle|Spark|Timing/.test(n)) return 'deg';
  if (/\bPW\b|Dead Time|Dwell|Pulse/.test(n)) return 'ms';
  if (/duty|Perc|\bTPS\b|\bVE\b|Load|Pedal Pos|Throttle Pos|Ethanol/i.test(n)) return 'pct';
  return 'other';
}
let UNITS = 'imperial';
const F = { c2f: v => v * 1.8 + 32, f2c: v => (v - 32) / 1.8, kpa2psi: v => v * 0.1450377, psi2kpa: v => v / 0.1450377, kmh2mph: v => v * 0.6213712, mph2kmh: v => v / 0.6213712 };
// Returns {u, f (SI→display), inv (display→SI), d (decimals)} for a channel under current units.
function unitFor(c){
  const id = v => v;
  if (UNITS === 'raw') return { u: '', f: id, inv: id, d: null };
  switch (c.kind){
    case 'temp':  return UNITS === 'imperial' ? { u:'°F', f:F.c2f, inv:F.f2c, d:0 } : { u:'°C', f:id, inv:id, d:0 };
    case 'press': return UNITS === 'imperial' ? { u:'psi', f:F.kpa2psi, inv:F.psi2kpa, d:1 } : { u:'kPa', f:id, inv:id, d:0 };
    case 'speed': return UNITS === 'imperial' ? { u:'mph', f:F.kmh2mph, inv:F.mph2kmh, d:0 } : { u:'km/h', f:id, inv:id, d:0 };
    case 'rpm':   return { u:'rpm', f:id, inv:id, d:0 };
    case 'afr':   return { u:'AFR', f:id, inv:id, d:2 };
    case 'lambda':return { u:'λ', f:id, inv:id, d:3 };
    case 'volt':  return { u:'V', f:id, inv:id, d:2 };
    case 'deg':   return { u:'°', f:id, inv:id, d:1 };
    case 'ms':    return { u:'ms', f:id, inv:id, d:2 };
    case 'pct':   return { u:'%', f:id, inv:id, d:1 };
    case 'trim':  return c.trimMult ? { u:'%', f:v => (v - 1) * 100, inv:v => v / 100 + 1, d:2 } : { u:'%', f:id, inv:id, d:2 };
    case 'raw':   return rawUnit(c);
    case 'frac':  return { u:'%', f:v => v * 100, inv:v => v / 100, d:1 };
    case 'state': case 'count': case 'gear': return { u:'', f:id, inv:id, d:0 };
    case 'afrerr':return { u:'AFR', f:id, inv:id, d:2 };
    case 'accel': return { u:'g', f:id, inv:id, d:2 };
    // torque is kept in N·m and power in kW; shown as lb·ft / hp unless metric
    case 'torque':return UNITS === 'imperial' ? { u:'lb·ft', f:v => v * 0.7375621, inv:v => v / 0.7375621, d:0 } : { u:'N·m', f:id, inv:id, d:0 };
    case 'power': return UNITS === 'imperial' ? { u:'hp', f:v => v * 1.341022, inv:v => v / 1.341022, d:0 } : { u:'kW', f:id, inv:id, d:0 };
    default:      return { u: c.uh || '', f:id, inv:id, d:null };
  }
}
// Raw sensor channels → sensor volts. Scale is chosen from the data type and the largest value seen.
function rawUnit(c){
  const id = v => v, m = c.rawMax;
  if (c.adc) return { u:'V', f: v => v * 5 / 65535, inv: v => v * 65535 / 5, d: 3 };   // MEITE: volts = 5 × raw / 65535
  if (!(m > 0)) return { u:'', f:id, inv:id, d:0 };
  let k;
  if (c.type === 0) k = m <= 5.5 ? 1 : m <= 5500 ? 0.001 : m <= 70000 ? 5 / 65535 : null;
  else k = m <= 1023 ? 5 / 1023 : m <= 4095 ? 5 / 4095 : 5 / 65535;
  if (k === null) return { u:'', f:id, inv:id, d:0 };
  return { u:'V', f: v => v * k, inv: v => v / k, d: 3 };
}
// State codes → names. Sync/Idle/Boost/VVT/TC come from the MEITE manual ("Logging Status Codes").
const STATE_LABELS_BUILTIN = {
  'Sync status': {0:'Not synced',1:'Crank sync',2:'Full sync'},
  'Idle Status': {0:'Inactive',1:'Cranking',2:'CL RTI delay',3:'OL high hold',4:'OL taper',5:'Normal',6:'Outside idle zone',7:'Manual duty'},
  'Boost Status': {0:'Inactive',1:'Active',2:'Inactive (over-boost)'},
  'VVT A Status': {0:'Inactive',1:'Active'}, 'VVT B Status': {0:'Inactive',1:'Active'},
  'Traction Ctrl. Status': {0:'Off',1:'Decreasing torque',2:'Returning torque'},
  'Pri. Fan Status': {0:'Off',1:'On'}, 'Sec. Fan Status': {0:'Off',1:'On'}, 'AC Status': {0:'Off',1:'On'},
  'Overrun Status': {0:'Inactive',1:'Active'}, 'Clutch SW Status': {0:'Off',1:'On'}, 'Master Relay Status': {0:'Off',1:'On'},
};
function stateLabel(c, v){
  if (!isFinite(v)) return null;
  const k = Math.round(v), user = Settings.stateLabels[c.name];
  if (user && user[k] !== undefined) return user[k];
  const D = defOf(c.name, c.id); if (D && D[4] && D[4][k] !== undefined) return D[4][k];
  const b = STATE_LABELS_BUILTIN[c.name];
  return b && b[k] !== undefined ? b[k] : null;
}
function fmtNum(v, d, kind){
  if (v === null || v === undefined || !isFinite(v)) return '—';
  if (d === null || d === undefined){ const a = Math.abs(v); d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a === Math.round(a) ? 0 : 3; }
  let s = v.toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);
  if (kind === 'trim' && v > 0) s = '+' + s;
  return s;
}
// Display text for a raw ECU value: "Normal (5)" for states, "14.7 AFR" for numbers.
function fmtVal(c, raw, withUnit = true){
  if (!c) return '—';
  if (c.kind === 'state' && UNITS !== 'raw'){ const L = stateLabel(c, raw); if (L) return `${L} (${Math.round(raw)})`; }
  const U = unitFor(c); const s = fmtNum(U.f(raw), U.d, c.kind);
  return withUnit && U.u && s !== '—' ? s + ' ' + U.u : s;
}

// ── Sample store: one timebase, one ring buffer per channel ─────────────────
class Store {
  constructor(defs, cap){
    cap = Math.ceil(Math.max(256, cap) / 256) * 256;   // whole 256-sample blocks, so block summaries never straddle the wrap
    this.cap = cap; this.n = 0; this.head = 0; this.version = 0; this.t0 = null; this.wraps = 0;
    this.t = new Float64Array(cap);
    this.chans = defs.map((d, i) => { const kind = d.kind || inferKind(d.name, d.id), D = defOf(d.name, d.id); return {
      i, id: d.id ?? null, name: d.name, type: d.type ?? 0, kind, step: (d.type ?? 0) >= 3 || kind === 'state' || kind === 'count' || kind === 'gear', derived: !!d.derived,
      buf: new Float32Array(cap), last: NaN,
      // min / max of each 16- and 256-sample block (physical index), so long time spans draw from summaries
      mn1: new Float32Array(cap >> 4), mx1: new Float32Array(cap >> 4), mn2: new Float32Array(cap >> 8), mx2: new Float32Array(cap >> 8), lastChangeT: -1e9, rawMax: 0,
      trimMult: D && D[2] === 'TrimModPercent' ? true : null, adc: !!(D && D[2] === 'ADCRaw'), uh: d.uh || (D ? D[1] : '') }; });
    this.byName = new Map(this.chans.map(c => [c.name, c]));
    for (const a in ALIAS) if (!this.byName.has(a) && this.byName.has(ALIAS[a])) this.byName.set(a, this.byName.get(ALIAS[a]));
  }
  push(t, vals){
    if (this.t0 === null) this.t0 = t;
    const i = this.head; this.t[i] = t; const ch = this.chans;
    const s1 = (i & 15) === 0, k1 = i >> 4, s2 = (i & 255) === 0, k2 = i >> 8;
    for (let k = 0; k < ch.length; k++){
      const c = ch[k], v = vals[k]; c.buf[i] = v;
      if (s1){ c.mn1[k1] = Infinity; c.mx1[k1] = -Infinity; } if (v < c.mn1[k1]) c.mn1[k1] = v; if (v > c.mx1[k1]) c.mx1[k1] = v;
      if (s2){ c.mn2[k2] = Infinity; c.mx2[k2] = -Infinity; } if (v < c.mn2[k2]) c.mn2[k2] = v; if (v > c.mx2[k2]) c.mx2[k2] = v;
      if (v !== c.last && !(v !== v && c.last !== c.last)){ if (c.last === c.last) c.lastChangeT = t; c.last = v; }
      if (c.kind === 'raw' && v > c.rawMax) c.rawMax = v;
      else if (c.kind === 'trim' && c.trimMult === null && isFinite(v) && v !== 0) c.trimMult = Math.abs(v) > 0.3 && Math.abs(v) < 3;
    }
    this.head = (i + 1) % this.cap; if (this.n < this.cap) this.n++; else this.wraps++;
    this.version++;
  }
  phys(i){ return (this.head - this.n + i + this.cap) % this.cap; }
  tAt(i){ return this.t[(this.head - this.n + i + this.cap) % this.cap]; }
  lowerBound(t){ let lo = 0, hi = this.n; while (lo < hi){ const m = (lo + hi) >> 1; if (this.tAt(m) < t) lo = m + 1; else hi = m; } return lo; }
  tMin(){ return this.n ? this.tAt(0) : 0; }
  tMax(){ return this.n ? this.tAt(this.n - 1) : 0; }
  valueAt(c, t){
    if (!this.n || t < this.tAt(0) - 0.05 || t > this.tAt(this.n - 1) + 0.6) return NaN;
    const j = this.lowerBound(t);
    if (j >= this.n) return c.buf[this.phys(this.n - 1)];
    if (j === 0) return c.buf[this.phys(0)];
    if (c.step) return c.buf[this.phys(this.tAt(j) === t ? j : j - 1)];
    return c.buf[this.phys(t - this.tAt(j - 1) < this.tAt(j) - t ? j - 1 : j)];
  }
}
/* ── Smoothed views of a channel ─────────────────────────────────────────────
   A smoothed trace is a shadow channel: same ring layout and 16/256-sample min/max block summaries as the
   real one, so every drawing fast path (column min/max, block range scans, valueAt) works on it unchanged.
   It is filled incrementally (O(1) per new sample) the first time it is drawn after new data arrives, and
   rebuilt only when the store or the smoothing settings change.
     avg — trailing moving average over N samples (window averaging)
     ema — exponential moving average with time constant τ seconds (irregular sample spacing is handled) */
const SMOOTH_CACHE = new WeakMap();
function smoothSpec(sm, c){
  if (!sm || !c || sm.mode === 'off' || !(sm.n > 0) || c.kind === 'state' || c.kind === 'count' || c.step) return null;
  return sm.mode === 'ema' ? { mode: 'ema', n: Math.max(0.02, +sm.n) } : { mode: 'avg', n: Math.max(2, Math.round(sm.n)) };
}
function smoothedChan(st, c, sm){
  const spec = smoothSpec(sm, c); if (!spec || !st) return c;
  let m = SMOOTH_CACHE.get(st); if (!m){ m = new Map(); SMOOTH_CACHE.set(st, m); }
  const key = c.i + '|' + spec.mode + '|' + spec.n; let s = m.get(key);
  if (!s){ const cap = st.cap; s = { i: c.i, id: c.id, name: c.name, type: c.type, kind: c.kind, step: false, trimMult: c.trimMult, adc: c.adc, uh: c.uh, rawMax: c.rawMax,
      buf: new Float32Array(cap), mn1: new Float32Array(cap >> 4).fill(Infinity), mx1: new Float32Array(cap >> 4).fill(-Infinity), mn2: new Float32Array(cap >> 8).fill(Infinity), mx2: new Float32Array(cap >> 8).fill(-Infinity),
      last: NaN, ver: -1, src: c, spec, sum: 0, cnt: 0, ema: NaN, lt: 0, smoothed: true };
    m.set(key, s); }
  smoothCatchUp(st, s); s.rawMax = c.rawMax; s.trimMult = c.trimMult;
  return s;
}
function smoothCatchUp(st, s){
  let fresh = st.version - s.ver;
  if (s.ver < 0 || fresh > st.n || fresh < 0){ fresh = st.n; s.sum = 0; s.cnt = 0; s.ema = NaN; s.lt = 0; }
  if (!fresh){ return; }
  const c = s.src, b = c.buf, o = s.buf, N = s.spec.n, avg = s.spec.mode === 'avg', tau = s.spec.n, T = st.t;
  for (let i = st.n - fresh; i < st.n; i++){
    const p = st.phys(i), v = b[p]; let y;
    if (avg){
      if (v === v){ s.sum += v; s.cnt++; }
      if (i - N >= 0){ const u = b[st.phys(i - N)]; if (u === u){ s.sum -= u; s.cnt--; } }
      y = s.cnt > 0 ? s.sum / s.cnt : NaN;
    } else {
      const t = T[p];
      if (v === v){ if (s.ema !== s.ema) s.ema = v; else { const a = 1 - Math.exp(-Math.max(0, t - s.lt) / tau); s.ema += a * (v - s.ema); } s.lt = t; }
      y = s.ema;
    }
    o[p] = y;
    if ((p & 15) === 0){ s.mn1[p >> 4] = Infinity; s.mx1[p >> 4] = -Infinity; } if (y < s.mn1[p >> 4]) s.mn1[p >> 4] = y; if (y > s.mx1[p >> 4]) s.mx1[p >> 4] = y;
    if ((p & 255) === 0){ s.mn2[p >> 8] = Infinity; s.mx2[p >> 8] = -Infinity; } if (y < s.mn2[p >> 8]) s.mn2[p >> 8] = y; if (y > s.mx2[p >> 8]) s.mx2[p >> 8] = y;
    s.last = y;
  }
  s.since = (s.since || 0) + fresh;
  if (avg && s.since > 4096){ s.since = 0; /* periodic exact re-sum against float drift */ let sm = 0, n = 0; for (let j = Math.max(0, st.n - N); j < st.n; j++){ const u = b[st.phys(j)]; if (u === u){ sm += u; n++; } } s.sum = sm; s.cnt = n; }
  s.ver = st.version;
}
// Effective smoothing for a trace: its own setting, else the view's.
function traceSmooth(tr){ const v = App.cur && App.cur.smooth; return tr.smooth || (v && v.on !== false ? v : null); }
const storeCapacity = n =>Math.max(20000, Math.min(200000, Math.floor(12e6 / Math.max(1, n))));

// ── Settings (persisted) ────────────────────────────────────────────────────
const PALETTE = ['#4da3ff','#ff8c1a','#2ee6b6','#ffd60a','#ff5ca8','#7ddc1f','#b18cff','#ff5252'];   // brighter, higher contrast on the dark background
const OLD_PALETTE_MAP = { '#338ced':'#4da3ff', '#e76624':'#ff8c1a', '#00a888':'#2ee6b6', '#d28e05':'#ffd60a', '#e24d8b':'#ff5ca8', '#0aac23':'#7ddc1f', '#9887ef':'#b18cff', '#eb6263':'#ff5252' };
const SWATCHES = [...PALETTE, '#ffffff','#b8b8b8','#00e5ff','#c6ff00','#ff3df2','#ffab91','#8c9eff','#69f0ae'];
const STATUS_COLORS = { good: '#3fcf55', warning: '#fbb315', critical: '#ff4d4f', cold: '#5aa9ff', none: null };
// Color scales: per channel, ordered segments; each covers values up to `max` (SI units).
const DEFAULT_SCALES = {
  'RPM':              [{max:6500,c:'none',l:''},{max:7000,c:'warning',l:'High rpm'},{max:Infinity,c:'critical',l:'Redline'}],
  'MAP':              [{max:100,c:'none',l:'Vacuum'},{max:190,c:'good',l:'Boost'},{max:210,c:'warning',l:'High boost'},{max:Infinity,c:'critical',l:'Over-boost'}],
  'Battery Voltage':  [{max:12.0,c:'critical',l:'Low'},{max:12.8,c:'warning',l:'Low'},{max:14.8,c:'good',l:''},{max:15.2,c:'warning',l:'High'},{max:Infinity,c:'critical',l:'Over-charge'}],
  'Coolant Temp.':    [{max:82.2222,c:'cold',l:'Cold'},{max:98.8889,c:'good',l:''},{max:104.4444,c:'warning',l:'Hot'},{max:Infinity,c:'critical',l:'Overheat'}],   // green 180–210 °F
  'Intake Air Temp.': [{max:50,c:'good',l:''},{max:65.5556,c:'warning',l:'Warm'},{max:Infinity,c:'critical',l:'Hot'}],
  'Oil Temp.':        [{max:70,c:'cold',l:'Cold'},{max:120,c:'good',l:''},{max:135,c:'warning',l:'Hot'},{max:Infinity,c:'critical',l:'Overheat'}],
  'Boost (gauge)':    [{max:0,c:'none',l:'Vacuum'},{max:90,c:'good',l:'Boost'},{max:110,c:'warning',l:'High boost'},{max:Infinity,c:'critical',l:'Over-boost'}],
};
const DEFAULT_ALARMS = [
  { name:'COOLANT OVERHEAT', ch:'Coolant Temp.', op:'>', v:104.4444, run:true, and:null, delay:1.0, level:'critical', on:true },
  { name:'LEAN UNDER BOOST', ch:'Int. WB AFR', op:'>', v:12.8, run:true, and:{ ch:'MAP', op:'>', v:140 }, delay:0.4, level:'critical', on:true },
  { name:'OVER-BOOST', ch:'MAP', op:'>', v:215, run:true, and:null, delay:0.3, level:'critical', on:true },
  { name:'Intake air hot', ch:'Intake Air Temp.', op:'>', v:65.5556, run:true, and:null, delay:3, level:'warning', on:true },
  { name:'Battery low', ch:'Battery Voltage', op:'<', v:12.0, run:true, and:null, delay:5, level:'warning', on:true },
  // op 'rises': latches when the value climbs more than v above its level `delay` s after startup (engine running, or connection when run is off)
  { name:'Lost sync', ch:'Lost sync count', op:'rises', v:0, run:true, and:null, delay:5, level:'warning', on:true },
];
const Settings = {
  units: 'imperial', scales: JSON.parse(JSON.stringify(DEFAULT_SCALES, (k, v) => v === Infinity ? 1e99 : v)),
  alarms: JSON.parse(JSON.stringify(DEFAULT_ALARMS)), stateLabels: {}, autoRecord: true, logSplitMin: 10, beep: true, v: 6,
  topPinned: false, sidePinned: false, editMode: false, viewId: 'overview', span: 30, runRpm: 400,
  // car model for gear / acceleration / torque / power (Settings › Vehicle)
  vehicle: { massLb: 2550, cda: 0.62, crr: 0.015, gearbox: 'auto', ratios: '', final: 0, tyre: '205/45R16', redline: 7000, speedMax: 160 },
  math: [],   // user maths channels: { name, expr, unit }
};
function loadSettings(){
  const vDef = Object.assign({}, Settings.vehicle);
  let saved = null; try { saved = JSON.parse(localStorage.getItem('me442dash.settings.v2') || 'null'); if (saved) Object.assign(Settings, saved); } catch(e){}
  Settings.vehicle = Object.assign(vDef, Settings.vehicle || {}); if (!Array.isArray(Settings.math)) Settings.math = [];
  for (const k in Settings.scales){ const segs = Settings.scales[k]; segs.forEach((seg, i) => { if (seg.max === null || seg.max >= 1e98 || (i === segs.length - 1 && !isFinite(seg.max))) seg.max = Infinity; }); }
  if (saved && !(saved.v >= 3)){   // one-time migration: auto-record off, oil-pressure alarm removed
    Settings.autoRecord = false; Settings.alarms = Settings.alarms.filter(a => a.name !== 'Oil pressure low'); Settings.v = 3; saveSettings();
  }
  if (saved && !(saved.v >= 4)){  // lost-sync warning added
    if (!Settings.alarms.some(a => a.ch === 'Lost sync count')) Settings.alarms.push(JSON.parse(JSON.stringify(DEFAULT_ALARMS.find(a => a.ch === 'Lost sync count'))));
    Settings.v = 4; saveSettings();
  }
  if (saved && !(saved.v >= 5)){  // main logs always on while the engine runs; user logs are separate
    Settings.autoRecord = true; Settings.logSplitMin = Settings.logSplitMin || 10; Settings.v = 5; saveSettings();
  }
  if (saved && !(saved.v >= 6)){  // coolant: green is 180–210 °F (was 140–212); only an unedited scale is changed
    const s = Settings.scales['Coolant Temp.'];
    if (s && s.length === 4 && Math.abs(s[0].max - 60) < 0.01 && Math.abs(s[1].max - 100) < 0.01){ s[0].max = 82.2222; s[1].max = 98.8889; }
    Settings.v = 6; saveSettings();
  }
  UNITS = Settings.units;
}
function saveSettings(){ App.styleRev = (App.styleRev || 0) + 1; try { localStorage.setItem('me442dash.settings.v2', JSON.stringify(Settings, (k, v) => v === Infinity ? 1e99 : v)); } catch(e){} }
function scaleFor(c, raw){
  const segs = Settings.scales[c.name]; if (!segs || !isFinite(raw)) return null;
  for (const s of segs) if (raw <= s.max) return s;
  return segs[segs.length - 1];
}

// ── App state ───────────────────────────────────────────────────────────────
const App = {
  store: null, source: null, session: null,
  view: { live: true, span: 30, end: 0 }, cursorT: null, pointer: { x: 0, y: 0 },
  views: [], cur: null, panels: [], targetPanel: null,
  rec: null, raw: [], rawBytes: 0, frameLog: [], lastListedReport: -1, selFrame: null, lastSchema: null,
  reportTimes: [], dirty: true, inspDirty: false, logsDir: null,
};
const $ = id => document.getElementById(id);
function el(tag, cls, text){ const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
let toastTimer = null;
function toast(msg, isErr, ms){
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = el('div', 'toast' + (isErr ? ' err' : ''), msg); document.body.appendChild(t);
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.remove(), ms || (isErr ? 9000 : 3500));
}
const uid = () => Math.random().toString(36).slice(2, 9);
const stamp = () => { const d = new Date(), p = v => String(v).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`; };
function download(blob, name){ const a = el('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }

/* ═══════════════════════════════════════════════════════════════════════════
   ECU session: handshake, keep-alive, schema + report decoding
   ═══════════════════════════════════════════════════════════════════════════ */
class EcuSession {
  constructor(transport, kind){
    this.tr = transport; this.kind = kind;
    this.parser = new FrameParser((f, t) => this.onFrame(f, t));
    this.schema = null; this.version = null; this.info = null; this.waiters = []; this.timers = []; this.closed = false;
    this.lastReportT = performance.now(); this.lastT = 0; this.vals = null; this.reportErrors = 0; this.onStall = null;
    this.q = Promise.resolve(); this.pending = null;
  }
  // One table request in flight at a time; the response is matched on class/command (+ optional predicate).
  request(cls, cmd, payload, opts){
    opts = opts || {};
    const job = () => new Promise((resolve, reject) => {
      if (this.closed) return reject(new Error('not connected'));
      if (!TX.allows(T_REQ, cls, cmd)) return reject(new Error('Blocked: writes are locked'));
      const p = { cls, cmd, match: opts.match, resolve, reject };
      p.timer = setTimeout(() => { if (this.pending === p) this.pending = null; reject(new Error('timeout')); }, opts.timeout || 2500);
      this.pending = p;
      this.send(T_REQ, cls, cmd, payload).catch(e => { clearTimeout(p.timer); if (this.pending === p) this.pending = null; reject(e); });
    });
    const r = this.q.then(job, job); this.q = r.catch(() => {}); return r;
  }
  async getTable(id, timeout){
    const pl = await this.request(C_TAB, TAB_GET, u16(id), { timeout: timeout || 2500, match: p => p.length < 3 || (p[1] | (p[2] << 8)) === id });
    if (pl[0] !== 0) throw Object.assign(new Error(`ECU status: ${STATUS_NAMES[pl[0]] || pl[0]}`), { status: pl[0] });
    if (pl.length < 5) throw new Error('short GetTable response');
    const size = pl[3] | (pl[4] << 8); if (5 + size > pl.length) throw new Error('truncated table body');
    return pl.slice(5, 5 + size);
  }
  async setTable(id, blob){
    const payload = new Uint8Array(4 + blob.length); payload.set(u16(id), 0); payload.set(u16(blob.length), 2); payload.set(blob, 4);
    const pl = await this.request(C_TAB, TAB_SET, payload, { timeout: 3000, match: p => p.length < 3 || (p[1] | (p[2] << 8)) === id });
    if (pl[0] !== 0) throw new Error(`ECU refused SetTable: ${STATUS_NAMES[pl[0]] || pl[0]}`);
  }
  async storeTable(id){
    const pl = await this.request(C_TAB, TAB_STORE, u16(id), { timeout: 5000, match: p => p.length < 3 || (p[1] | (p[2] << 8)) === id });
    if (pl[0] !== 0) throw new Error(`ECU refused StoreInNVM: ${STATUS_NAMES[pl[0]] || pl[0]}`);
  }
  onBytes(chunk){ const t = performance.now() / 1000; if (this.kind !== 'replay') recordRaw(0, t, chunk); this.parser.push(chunk, t); }
  async send(type, cls, cmd, payload){
    if (!TX.allows(type, cls, cmd)) throw new Error(`Blocked by the write lock: ${type}:${cls}:${cmd}`);
    const f = buildFrame(type, cls, cmd, payload), t = performance.now() / 1000;
    logFrame('tx', f, t); recordRaw(1, t, f); await this.tr.write(f);
  }
  waitFor(cls, cmd, ms){
    return new Promise((res, rej) => { const w = { cls, cmd, res, rej };
      w.timer = setTimeout(() => { this.waiters = this.waiters.filter(x => x !== w); rej(new Error('timeout')); }, ms); this.waiters.push(w); });
  }
  onFrame(f, t){
    logFrame('rx', f, t);
    const type = f[4], cls = f[5], cmd = f[6], n = f[2] | (f[3] << 8), pl = f.subarray(7, 7 + n);
    if (type !== T_RESP) return;
    const pq = this.pending;
    if (pq && pq.cls === cls && pq.cmd === cmd && (!pq.match || pq.match(pl))){ clearTimeout(pq.timer); this.pending = null; pq.resolve(pl); }
    for (const w of this.waiters.slice()) if (w.cls === cls && w.cmd === cmd){ clearTimeout(w.timer); this.waiters = this.waiters.filter(x => x !== w); w.res(pl); }
    if (cls === 0 && cmd === 0) this.onReport(pl, t);
    else if (cls === 0 && cmd === 2) this.onSchema(pl, 3, 1);
    else if (cls === 0 && cmd === 3) this.onSchema(pl, 4, 2);
    else if (cls === 4 && cmd === 0) this.onInfo(pl);
  }
  onInfo(pl){
    const strs = []; let s = 1;
    for (let i = 1; i <= pl.length; i++) if (i === pl.length || pl[i] === 0){ strs.push(new TextDecoder().decode(pl.subarray(s, i))); s = i + 1; }
    this.info = { product: strs[0] || '', model: strs[1] || '', version: strs[2] || '', fw: strs[3] || '' };
    App.ecuText = [this.info.product, this.info.model, this.info.version && ('v' + this.info.version.replace(/^v/i, '')), this.info.fw && ('fw ' + this.info.fw)].filter(Boolean).join(' · ');
    if (this.kind !== 'replay') try { tuneOnInfo(this.info); } catch(e){ console.error(e); }
  }
  onSchema(pl, start, countAt){
    if (pl.length <= 1){ this.version = 1; return; }
    const count = pl[countAt] | (pl[countAt + 1] << 8), ids = [], types = [];
    for (let k = 0, off = start; k < count && off + 3 <= pl.length; k++, off += 3){ ids.push(pl[off] | (pl[off + 1] << 8)); types.push(pl[off + 2]); }
    this.setSchema(ids, types, 2);
  }
  setSchema(ids, types, version){
    const offsets = []; let o = 1;
    for (const ty of types){ offsets.push(o); o += (TYPE_INFO[ty] || TYPE_INFO[0]).s; }
    this.schema = { ids, types, offsets, size: o }; this.version = version; App.lastSchema = this.schema;
    this.vals = new Float32Array(ids.length);
    adoptSchema(ids.map((id, k) => ({ id, name: nameFor(id), type: types[k] })), this.kind === 'replay' ? 'log' : this.kind);
    renderSchemaTab();
  }
  onReport(pl, t){
    if (pl.length < 1) return;
    if (pl[0] !== 0){ this.reportErrors++; return; }
    const dv = new DataView(pl.buffer, pl.byteOffset, pl.byteLength);
    if (!this.schema || this.version === 1){
      if (pl.length >= 3){
        const count = dv.getUint16(1, true);
        if (count && pl.length === 3 + count * 6){
          if (!this.schema || this.schema.ids.length !== count){ const ids = []; for (let k = 0; k < count; k++) ids.push(dv.getUint16(3 + k*6, true)); this.setSchema(ids, ids.map(() => 0), 1); }
          for (let k = 0; k < count; k++) this.vals[k] = dv.getFloat32(5 + k*6, true);
          return this.commit(t);
        }
      }
      if (!this.schema) return;
    }
    const S = this.schema, vals = this.vals, L = pl.length;
    if (L !== S.size) this.reportErrors++;
    for (let k = 0; k < S.ids.length; k++){
      const o = S.offsets[k], ty = S.types[k];
      if (o + (TYPE_INFO[ty] || TYPE_INFO[0]).s > L){ vals[k] = NaN; continue; }
      switch (ty){
        case 0: vals[k] = dv.getFloat32(o, true); break; case 1: vals[k] = dv.getInt16(o, true); break;
        case 2: vals[k] = dv.getUint16(o, true); break; case 3: vals[k] = dv.getInt8(o); break;
        case 4: case 5: vals[k] = pl[o]; break; default: vals[k] = dv.getFloat32(o, true);
      }
    }
    this.commit(t);
  }
  commit(t){
    if (t <= this.lastT) t = this.lastT + 0.001;
    this.lastT = t; this.lastReportT = performance.now(); App.reportTimes.push(this.lastReportT);
    pushSample(t, this.vals);
  }
  async start(){
    setStatus('connecting', 'Handshaking…');
    let ok = false;
    for (let a = 0; a < 3 && !ok && !this.closed; a++){ try { const p = this.waitFor(4, 0, 1500); await this.send(T_REQ, 4, 0); await p; ok = true; } catch(e){} }
    if (this.closed) return;
    ok = false;
    for (let a = 0; a < 3 && !ok && !this.closed; a++){ try { const p = this.waitFor(0, 2, 2000); await this.send(T_REQ, 0, 2, Uint8Array.of(1)); await p; ok = true; } catch(e){} }
    if (this.closed) return;
    this.lastReportT = performance.now();
    this.timers.push(setInterval(() => { if (!this.closed) this.send(T_RESP, 0, 1).catch(() => {}); }, 1500));
    let lastKick = 0;
    this.timers.push(setInterval(() => {
      if (this.closed) return;
      const idle = performance.now() - this.lastReportT;
      if (this.schema && idle < 2500){ setStatus(this.kind === 'demo' ? 'demo' : 'streaming', this.kind === 'demo' ? 'Demo ECU' : 'Streaming'); return; }
      if (idle > 12000){ if (this.onStall) this.onStall(); return; }
      if (idle > 3500 && performance.now() - lastKick > 3000){ lastKick = performance.now(); setStatus('stalled', 'No data — re-requesting'); this.send(T_REQ, 0, 2, Uint8Array.of(1)).catch(() => {}); }
    }, 1000));
  }
  async stop(){
    this.closed = true; this.timers.forEach(clearInterval); this.timers = [];
    try { await this.send(T_REQ, 0, 2, Uint8Array.of(0)); } catch(e){}
    await new Promise(r => setTimeout(r, 80));
    try { await this.tr.close(); } catch(e){}
  }
}

class SerialTransport {
  constructor(port){ this.port = port; this.reader = null; this.writer = null; this.closing = false; this.loop = null; }
  async open(baud, onBytes, onLost){
    await this.port.open({ baudRate: baud, bufferSize: 1 << 16 });
    try { await this.port.setSignals({ dataTerminalReady: true, requestToSend: true }); } catch(e){}
    this.writer = this.port.writable.getWriter();
    this.loop = (async () => {
      while (this.port.readable && !this.closing){
        this.reader = this.port.readable.getReader();
        try { for(;;){ const { value, done } = await this.reader.read(); if (done) break; if (value && value.length) onBytes(value); } }
        catch(e){ if (!this.closing) console.warn('[ME442] read error', e); }
        finally { try { this.reader.releaseLock(); } catch(e){} }
      }
      if (!this.closing) onLost();
    })();
  }
  async write(f){ await this.writer.write(f); }
  async close(){
    if (this.closing) return; this.closing = true;
    try { await this.reader?.cancel(); } catch(e){}
    try { await Promise.race([this.loop, new Promise(r => setTimeout(r, 500))]); } catch(e){}
    try { this.writer?.releaseLock(); } catch(e){}
    try { await this.port.close(); } catch(e){}
  }
}

/* WebUSB transport — for phones (Chrome on Android has WebUSB; wired Web Serial is not available there yet).
   The ME442 enumerates as a standard USB CDC-ACM device (VID 1FC9 / PID 823D, class 02/02 + data class 0A), so we claim
   its data interface and move the same bytes over its bulk endpoints. Line coding / DTR-RTS are sent like a COM port. */
class UsbTransport {
  constructor(dev){ this.dev = dev; this.port = dev; this.closing = false; this.loop = null; }
  async open(baud, onBytes, onLost){
    const d = this.dev;
    if (!d.opened) await d.open();
    if (d.configuration === null) await d.selectConfiguration(1);
    const ifs = d.configuration.interfaces;
    const bulk = alt => { const i = alt.endpoints.find(e => e.type === 'bulk' && e.direction === 'in'), o = alt.endpoints.find(e => e.type === 'bulk' && e.direction === 'out'); return i && o ? [i, o] : null; };
    let data = null, alt = null;
    for (const I of ifs) for (const A of I.alternates) if (A.interfaceClass === 0x0A && bulk(A)){ data = I; alt = A; break; }
    if (!data) for (const I of ifs) for (const A of I.alternates) if (bulk(A) && !data){ data = I; alt = A; }   // vendor-specific fallback
    if (!data) throw new Error('No bulk data interface on this USB device');
    const ctrl = ifs.find(I => I.alternates.some(A => A.interfaceClass === 0x02));
    if (ctrl) try { await d.claimInterface(ctrl.interfaceNumber); } catch(e){}
    await d.claimInterface(data.interfaceNumber);
    if (alt.alternateSetting) await d.selectAlternateInterface(data.interfaceNumber, alt.alternateSetting);
    const [ein, eout] = bulk(alt); this.ein = ein.endpointNumber; this.eout = eout.endpointNumber; this.pkt = ein.packetSize || 64;
    const idx = ctrl ? ctrl.interfaceNumber : data.interfaceNumber;
    try {   // SET_LINE_CODING (baud, 1 stop, no parity, 8 bits) and SET_CONTROL_LINE_STATE (DTR + RTS)
      const lc = new DataView(new ArrayBuffer(7)); lc.setUint32(0, baud, true); lc.setUint8(4, 0); lc.setUint8(5, 0); lc.setUint8(6, 8);
      await d.controlTransferOut({ requestType: 'class', recipient: 'interface', request: 0x20, value: 0, index: idx }, lc.buffer);
      await d.controlTransferOut({ requestType: 'class', recipient: 'interface', request: 0x22, value: 0x03, index: idx });
    } catch(e){ console.warn('[ME442] CDC setup', e); }
    this.ifaces = [data.interfaceNumber].concat(ctrl ? [ctrl.interfaceNumber] : []);
    this.loop = (async () => {
      while (!this.closing){
        try {
          const r = await d.transferIn(this.ein, Math.max(this.pkt * 16, 1024));
          if (r.status === 'stall'){ await d.clearHalt('in', this.ein); continue; }
          if (r.data && r.data.byteLength) onBytes(new Uint8Array(r.data.buffer, r.data.byteOffset, r.data.byteLength).slice());
        } catch(e){ if (!this.closing){ console.warn('[ME442] usb read', e); break; } }
      }
      if (!this.closing) onLost();
    })();
  }
  async write(f){ await this.dev.transferOut(this.eout, f); }
  async close(){
    if (this.closing) return; this.closing = true;
    try { await this.dev.controlTransferOut({ requestType: 'class', recipient: 'interface', request: 0x22, value: 0, index: this.ifaces ? this.ifaces[this.ifaces.length - 1] : 0 }); } catch(e){}
    for (const n of this.ifaces || []) try { await this.dev.releaseInterface(n); } catch(e){}
    try { await this.dev.close(); } catch(e){}
    try { await Promise.race([this.loop, new Promise(r => setTimeout(r, 500))]); } catch(e){}
  }
}

// Simulated ME442 speaking the real wire protocol, so the demo exercises the decoder end to end.
class DemoEcu {
  constructor(){
    this.ids = [1,2,3,4,5,6,7,8,9,13,14,15,16,17,18,29,31,34,530,532,533,534,539,581,582,585,586,587,588,595,597,635,650,651,652,653,654,655,656,658,
                703,705,750,751,753,754,755,756,758,801,901,902,904,940,941,950,1024,1025,1027,2150,2151,2152,2160,2161];
    const ints = {2:4,3:2,5:2,7:2,13:2,15:2,17:2,635:5,653:4,705:4,753:4,904:4,941:4,950:4,2150:4,2151:4,2152:4};
    this.types = this.ids.map(id => ints[id] ?? 0);
    this.reporting = false; this.lastAck = 0; this.t = 0; this.timer = null; this.out = []; this.frameNo = 0;
    this.s = { rpm: 900, tps: 0, map: 35, boost: 0, gear: 0, speed: 0, clt: 72, iat: 26, oilT: 60, afr: 14.7, ltrim: 1, fan: 0, lost: 0, knock: 0, idleI: 0, boostI: 0 };
    // Tables (your real VE and ignition tables from MEITE) so the demo exercises reads, writes and autotune.
    const X = [500,800,1400,1800,2000,2600,3100,3700,4300,4900,5400,6000,6500,7000,7200,7500], Y = [25,35,40,45,55,67,80,90,100,115,130,145,160,175,190,205], IX = [500,800,1400,1600,2000,2600,3100,3700,4300,4900,5400,6000,6500,7000,7200,7500];
    const VE = [80, 80, 80, 80, 82, 82, 93, 93, 93, 92, 112, 112, 112, 112, 112, 112, 80, 80, 80, 80, 82, 80, 76, 77, 81, 78, 77, 72, 71, 71, 71, 68, 80, 80, 80, 77, 75, 77, 75, 78, 87, 83, 78, 73, 73, 73, 71, 67, 80, 80, 80, 76, 76, 82, 78, 78, 86, 86, 85, 76, 77, 77, 74, 72, 80, 80, 80, 76, 78, 79, 78, 78, 84, 87, 88, 81, 79, 76, 74, 73, 80, 80, 80, 80, 79, 78, 78, 80, 83, 87, 89, 85, 83, 81, 77, 76, 80, 80, 84, 86, 82, 83, 78, 79, 85, 89, 92, 91, 93, 82, 80, 80, 80, 80, 86, 88, 89, 85, 80, 82, 87, 91, 93, 95, 94, 91, 90, 90, 100, 100, 100, 100, 90, 91, 81, 84, 88, 94, 95, 95, 96, 96, 96, 96, 100, 100, 100, 100, 113, 100, 88, 87, 92, 96, 96, 96, 96, 97, 98, 97, 100, 100, 100, 100, 113, 113, 95, 95, 95, 97, 98, 100, 100, 100, 99, 98, 100, 100, 100, 100, 113, 113, 104, 100, 100, 100, 101, 102, 103, 103, 104, 104, 100, 100, 100, 100, 113, 113, 108, 101, 102, 103, 103, 105, 105, 106, 106, 105, 100, 100, 100, 100, 113, 113, 113, 101, 103, 104, 105, 106, 106, 107, 107, 106, 100, 100, 100, 100, 113, 113, 112, 103, 105, 105, 106, 108, 108, 108, 108, 108, 100, 100, 100, 100, 113, 113, 112, 105, 106, 107, 108, 109, 109, 109, 109, 109], IGN = [20, 20, 20, 20, 20, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 20, 20, 20, 25, 30, 35, 35, 35, 35, 35, 35, 35, 36, 36, 37, 20, 20, 20, 20, 25, 30, 33, 33, 33, 33, 33, 33, 33, 34, 34, 34, 20, 20, 20, 20, 25, 31, 31, 30, 31, 31, 31, 32, 32, 33, 34, 36, 20, 20, 20, 20, 25, 31, 32, 31, 31, 32, 32, 33, 33, 34, 34, 35, 20, 20, 20, 19, 25, 29, 29, 29, 30, 30, 31, 32, 32, 33, 33, 34, 10, 13, 14, 14, 18, 23, 23, 23, 24, 25, 27, 28, 29, 30, 31, 32, 10, 13, 14, 14, 16, 18, 19, 20, 20, 22, 23, 24, 27, 27, 28, 29, 10, 13, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 25, 26, 26, 27, 10, 13, 13, 14, 15, 15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 25, 10, 13, 13, 14, 15, 14, 15, 17, 18, 19, 20, 21, 22, 22, 23, 24, 10, 13, 13, 14, 15, 14, 15, 16, 18, 19, 19, 20, 21, 22, 22, 23, 10, 12, 13, 13, 14, 13, 14, 15, 17, 17, 18, 19, 19, 20, 21, 21, 10, 12, 12, 12, 12, 12, 12, 12, 14, 14, 15, 15, 16, 17, 17, 18, 10, 11, 12, 11, 11, 10, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 10, 10, 11, 10, 10, 9, 9, 9, 10, 10, 11, 11, 11, 12, 12, 12];
    const afr = Float32Array.from({ length: 256 }, (_, k) => { const y = Y[k >> 4]; return y <= 80 ? 14.7 : y <= 90 ? 14.2 : y <= 100 ? 13.2 : +(13.2 - (y - 100) / 105 * 1.7).toFixed(2); });
    const T = (name, x, z) => ({ name, type: 2, rows: 16, cols: 16, x: Float32Array.from(x), y: Float32Array.from(Y), z: Float32Array.from(z), en: 1 });
    this.tables = new Map([[4353, T('Inj. Base VE (1)', X, VE)], [4380, T('Inj. Base VE (2)', X, VE)], [4100, T('Ign. Adv. (Pri 1)', IX, IGN)], [4110, T('Ign. Adv. (Pri 2)', IX, IGN)], [4352, T('Inj. Target AFR', X, afr)]]);
    for (const t of this.tables.values()){ t.nvm = Float32Array.from(t.z); t.z0 = Float32Array.from(t.z); }
  }
  lookup(id, x, y, field){
    const t = this.tables.get(id), z = t[field || 'z'], ax = axisPos(t.x, x), ay = axisPos(t.y, y), C = t.cols;
    const a = z[ay.i0*C+ax.i0], b = z[ay.i0*C+ax.i1], c = z[ay.i1*C+ax.i0], d = z[ay.i1*C+ax.i1];
    return (a*(1-ax.f) + b*ax.f) * (1-ay.f) + (c*(1-ax.f) + d*ax.f) * ay.f;
  }
  // The simulated engine's real VE differs from the table by up to about ±10 %, so autotune has something to fix.
  trueVE(x, y){ return this.lookup(4353, x, y, 'z0') * (1 + 0.07 * Math.sin(x / 1100) * Math.cos(y / 38) + 0.04 * Math.sin(y / 23 + x / 2600)); }
  serialize(t){
    const n = 4 + t.rows*4 + t.cols*4 + t.rows*t.cols*4, b = new Uint8Array(n), dv = new DataView(b.buffer); let o = 4;
    b[0] = t.type; b[1] = t.en; b[2] = t.rows; b[3] = t.cols;
    for (const v of t.y){ dv.setFloat32(o, v, true); o += 4; } for (const v of t.x){ dv.setFloat32(o, v, true); o += 4; } for (const v of t.z){ dv.setFloat32(o, v, true); o += 4; }
    return b;
  }
  handleTable(cmd, pl){
    const id = pl[0] | (pl[1] << 8), t = this.tables.get(id), st = s => Uint8Array.of(s, id & 255, id >> 8);
    if (cmd === 1){ if (!t) return this.emit(T_RESP, 1, 1, st(1)); const body = this.serialize(t), p = new Uint8Array(5 + body.length);
      p[1] = id & 255; p[2] = id >> 8; p[3] = body.length & 255; p[4] = body.length >> 8; p.set(body, 5); return this.emit(T_RESP, 1, 1, p); }
    if (cmd === 0){ if (!t) return this.emit(T_RESP, 1, 0, st(2)); const size = pl[2] | (pl[3] << 8); let pb;
      try { pb = parseBlob(pl.subarray(4, 4 + size)); } catch(e){ return this.emit(T_RESP, 1, 0, st(2)); }
      if (pb.rows !== t.rows || pb.cols !== t.cols) return this.emit(T_RESP, 1, 0, st(2)); t.z = Float32Array.from(pb.z); return this.emit(T_RESP, 1, 0, st(0)); }
    if (cmd === 6){ if (!t) return this.emit(T_RESP, 1, 6, st(1)); t.nvm = Float32Array.from(t.z); return this.emit(T_RESP, 1, 6, st(0)); }
    this.emit(T_RESP, 1, cmd, st(3));
  }
  async open(baud, onBytes){ this.onBytes = onBytes; this.pump = setInterval(() => this.flush(), 8); }
  async close(){ clearInterval(this.pump); clearInterval(this.timer); this.reporting = false; }
  async write(f){
    const type = f[4], cls = f[5], cmd = f[6];
    setTimeout(() => {
      if (type === T_REQ && cls === 4 && cmd === 0) this.emit(T_RESP, 4, 0, Uint8Array.of(0, ...new TextEncoder().encode('ME442-V2B-PNP\0MX5 (demo)\0' + '62\0' + '4.2.1\0' + 'DEMO\0')));
      else if (type === T_REQ && cls === 0 && cmd === 2){
        if (f[7]){
          const pl = new Uint8Array(3 + this.ids.length * 3); pl[1] = this.ids.length & 255; pl[2] = this.ids.length >> 8;
          this.ids.forEach((id, k) => { pl[3+k*3] = id & 255; pl[4+k*3] = id >> 8; pl[5+k*3] = this.types[k]; });
          this.emit(T_RESP, 0, 2, pl); this.reporting = true; this.lastAck = performance.now();
          clearInterval(this.timer); this.timer = setInterval(() => this.tick(), 100);   // 10 Hz like the real ECU
        } else { this.reporting = false; clearInterval(this.timer); this.emit(T_RESP, 0, 2, Uint8Array.of(0)); }
      } else if (cls === 0 && cmd === 1) this.lastAck = performance.now();
      else if (type === T_REQ && cls === 1) this.handleTable(cmd, f.subarray(7, 7 + (f[2] | (f[3] << 8))).slice());
    }, 6 + Math.random() * 10);
  }
  emit(type, cls, cmd, pl){ const f = buildFrame(type, cls, cmd, pl); if (++this.frameNo % 600 === 0) f[7 + Math.floor(Math.random() * Math.max(1, pl.length))] ^= 0x5A; this.out.push(f); }
  flush(){
    if (!this.out.length) return;
    const total = this.out.reduce((a, f) => a + f.length, 0), all = new Uint8Array(total); let o = 0;
    for (const f of this.out){ all.set(f, o); o += f.length; } this.out = [];
    for (let p = 0; p < all.length;){ const n = 1 + Math.floor(Math.random() * 180); this.onBytes(all.subarray(p, Math.min(all.length, p + n))); p += n; }
  }
  tick(){
    if (!this.reporting) return;
    if (performance.now() - this.lastAck > 10000){ this.reporting = false; return; }
    const dt = 0.1; this.t += dt; const s = this.s, T = this.t % 64;
    const ratio = [0, 3.14, 1.89, 1.33, 1.0, 0.81, 0.71], fd = 4.1, k = 8.556;
    let tpsT = T < 6 ? 0 : T < 7.5 ? 45 : T < 10 ? 0 : T < 27 ? 100 : T < 36 ? 18 + 6 * Math.sin(T * 1.3) : 0;
    s.tps += Math.max(-250*dt, Math.min(250*dt, tpsT - s.tps));
    const driving = T >= 10 && T < 43;
    if (driving && s.gear === 0) s.gear = 1;
    if (!driving && T >= 43 && s.speed < 12) s.gear = 0;
    if (s.gear > 0){
      const torque = Math.max(0, (s.map - 30) / 140) * (s.rpm > 1500 ? 1 : 0.6);
      const acc = torque * 9.5 / (1 + s.gear * 0.55) * (s.tps > 5 ? 1 : 0) - 0.00012 * s.speed * s.speed - (s.tps < 3 ? 1.6 : 0.3);
      s.speed = Math.max(0, s.speed + acc * dt * 3.6);
      s.rpm = Math.max(s.tps < 3 && s.speed < 15 ? 900 : 1100, s.speed * ratio[s.gear] * fd * k);
      if (s.rpm > 6900 && s.gear < 6) s.gear++;
      if (s.rpm < 1800 && s.gear > 1 && s.tps > 10) s.gear--;
    } else { s.rpm += (900 + s.tps * 60 - s.rpm) * Math.min(1, dt * (s.tps > 0 ? 6 : 2.5)); s.speed = Math.max(0, s.speed - 8 * dt); }
    const boostTarget = s.tps > 70 ? 175 : 101;
    const wantBoost = s.tps > 70 && s.rpm > 2800 ? Math.min(1, (s.rpm - 2800) / 1800) * 75 : 0;
    s.boost += (wantBoost - s.boost) * dt / 0.55;
    const natural = s.tps < 2 ? 34 - Math.min(10, s.rpm / 900) + (s.rpm > 1200 ? -8 : 0) : 30 + s.tps * 0.72;
    s.map += (Math.min(101, natural) + s.boost - s.map) * Math.min(1, dt * 9);
    const overheat = App.demoOverheat ? 1 : 0;
    s.clt += ((overheat ? 112 : s.fan ? 88 : 96) - s.clt) * dt * (overheat ? 0.25 : 0.02);
    if (s.clt > 95) s.fan = 1; if (s.clt < 91) s.fan = 0;
    s.iat += ((26 + s.boost * 0.18) - s.iat) * dt * 0.15; s.oilT += ((95 + s.rpm / 400) - s.oilT) * dt * 0.01;
    const overrun = s.tps < 2 && s.rpm > 1800 && s.gear > 0 ? 1 : 0;
    const tgt = this.lookup(4352, s.rpm, s.map), tblVE = this.lookup(4353, s.rpm, s.map), realVE = this.trueVE(s.rpm, s.map);
    s.afr += ((overrun ? 22.5 : tgt * realVE / (tblVE * s.ltrim)) - s.afr) * Math.min(1, dt * 7);
    if (!overrun && s.map < 100) s.ltrim = Math.max(0.8, Math.min(1.2, s.ltrim + (s.afr / tgt - 1) * dt * 0.8)); else s.ltrim += (1 - s.ltrim) * dt * 0.3;
    const n = () => Math.random() - 0.5, idle = s.tps < 2 && s.rpm < 1300;
    const ve = tblVE;
    const scatter = idle ? Math.round(n() * 6) / 2 : 0;
    const adv = this.lookup(4100, s.rpm, s.map) + scatter;
    if (Math.random() < 0.002) s.lost++;
    s.knock = s.map > 150 && Math.random() < 0.01 ? 1 : (Math.random() < 0.1 ? 0 : s.knock);
    const cltTrim = 1 + Math.max(0, 85 - s.clt) * 0.004 - 0.05, iatTrim = 1 + (26 - s.iat) * 0.0018;
    const basePw = 1.1 + ve / 100 * s.map / 101 * 7.2, pw = overrun ? 0 : basePw * cltTrim * iatTrim * s.ltrim + 0.62;
    const idleTarget = 950 + Math.max(0, 80 - s.clt) * 8, idleErr = idle ? idleTarget - s.rpm : 0;
    s.idleI = idle ? Math.max(-10, Math.min(10, s.idleI + idleErr * 0.002)) : s.idleI * 0.95;
    const boostErr = boostTarget - s.map; s.boostI = wantBoost > 0 ? Math.max(-15, Math.min(15, s.boostI + boostErr * 0.01)) : 0;
    const V = {1:s.rpm + n()*6, 2:2, 3:s.lost, 4:Math.min(100, pw * s.rpm / 1200), 5:Math.round((s.map / 300 * 4.5 + 0.25) / 5 * 4095), 6:s.map + n()*0.3,
      7:Math.round((s.tps / 100 * 3.8 + 0.5) / 5 * 4095), 8:s.tps, 9:Math.min(250, s.map / 101 * 100), 13:Math.round((3.6 - s.clt / 40) / 5 * 4095), 14:s.clt,
      15:Math.round((3.4 - s.iat / 45) / 5 * 4095), 16:s.iat, 17:Math.round(14.1 / 4 / 5 * 4095), 18:14.05 + n()*0.06 - (s.fan ? 0.25 : 0), 29:s.oilT,
      31:s.rpm < 300 ? 0 : 120 + s.rpm / 20 + n()*4, 34:s.map * s.rpm / 6000,
      530:adv - scatter, 532:s.knock ? -2 : 0, 533:s.clt < 70 ? 3 : 0, 534:s.iat > 45 ? -(s.iat - 45) * 0.2 : 0, 539:scatter, 581:tgt, 582:ve - 5, 585:ve, 586:basePw,
      587:cltTrim, 588:iatTrim, 595:s.ltrim, 597:0.62, 635:s.fan ? 2 : 0, 650:scatter, 651:idle ? 28 : 22, 652:idleTarget, 653:idle ? 5 : 6, 654:idle ? 28 + s.idleI + n()*2 : 22,
      655:idle ? idleErr * 0.01 : 0, 656:s.idleI, 658:idleErr, 703:s.knock ? 1.4 : 0.3 + n()*0.1, 705:s.knock,
      750:wantBoost > 0 ? 45 : 0, 751:boostTarget, 753:wantBoost > 0 ? 1 : 0, 754:wantBoost > 0 ? Math.min(85, 45 + s.boostI + boostErr * 0.2) : 0, 755:wantBoost > 0 ? boostErr * 0.2 : 0,
      756:s.boostI, 758:wantBoost > 0 ? boostErr : 0, 801:70 + n()*2, 901:overrun ? 0 : s.afr - tgt, 902:1, 904:0, 940:s.speed, 941:s.gear, 950:overrun ? 2 : 0,
      1024:adv - (s.knock ? 2 : 0), 1025:3, 1027:pw, 2150:3, 2151:3, 2152:3, 2160:s.afr / 14.7 + n()*0.002, 2161:s.afr + n()*0.03};
    const size = 1 + this.types.reduce((a, ty) => a + TYPE_INFO[ty].s, 0), pl = new Uint8Array(size), dv = new DataView(pl.buffer); let o = 1;
    this.ids.forEach((id, k) => { const v = V[id] ?? 0, ty = this.types[k];
      switch (ty){ case 0: dv.setFloat32(o, v, true); break; case 1: dv.setInt16(o, v, true); break; case 2: dv.setUint16(o, Math.max(0, Math.min(65535, v)), true); break;
        case 3: dv.setInt8(o, v); break; default: dv.setUint8(o, Math.max(0, Math.min(255, v))); }
      o += TYPE_INFO[ty].s; });
    this.emit(T_RESP, 0, 0, pl);
  }
}

/* ═══════════════════════════════════════════════════════════════════════════
   Connection management: auto-connect on USB plug-in, automatic reconnect
   - On page load the dashboard looks for the ECU straight away (no click needed once the browser has been
     allowed the port, which takes one click on Connect the very first time).
   - Plugging the USB in fires Web Serial's "connect" event: the dashboard connects at once, even after a
     manual Disconnect. Unplugging is noticed immediately ("disconnect" event), not after a stall timeout.
   - While waiting it polls the allowed ports every 2 s as a fallback (cheap: no port is opened).
   - Disconnect pauses auto-connect until the next plug-in, a Connect click or a page reload.
   - Viewing a log is never interrupted: a plug-in only offers "Back to live".
   ═══════════════════════════════════════════════════════════════════════════ */
const ConnOpts = { baud: 230400, allPorts: false };
try { Object.assign(ConnOpts, JSON.parse(localStorage.getItem('me442dash.conn') || '{}')); } catch(e){}
const Conn = { want: false, attempt: 0, timer: null, busy: false };
function setStatus(s, text){ const h = $('hud'); h.dataset.s = s; $('hudText').textContent = text; App.status = s; }
function setAuto(on){ try { localStorage.setItem('me442dash.autoconnect', on ? '1' : '0'); } catch(e){} }
function updateConnectButton(){
  const live = !!(App.session && App.session.kind === 'ecu');
  $('btnConnect').textContent = live ? 'Disconnect' : App.source === 'log' ? 'Back to live' : Conn.want ? 'Connect now' : 'Connect';
  $('btnConnect').title = live ? 'Disconnect (auto-connect resumes when the USB is plugged in again)' : 'Connect to the ECU over USB (it also connects by itself when plugged in)';
  $('btnConnect').classList.toggle('primary', !live); $('btnConnOpts').classList.toggle('primary', !live);
}
async function closeSession(){ const s = App.session; App.session = null; tuneOnLost(); if (s){ try { await s.stop(); } catch(e){} } updateConnectButton(); }
const isEcuPort = p => { const i = p.getInfo(); return i.usbVendorId === 0x1FC9; };
// Phones: Chrome on Android talks to the ECU through WebUSB. Desktop Chrome / Edge use Web Serial (COM port).
const IS_ANDROID = /Android/i.test(navigator.userAgent);
const HAS_SERIAL = 'serial' in navigator, HAS_USB = 'usb' in navigator;
const useUsb = () => HAS_USB && (!HAS_SERIAL || IS_ANDROID || !!ConnOpts.usb);
const canConnect = () => HAS_SERIAL || HAS_USB;
async function findUsb(){ const ds = await navigator.usb.getDevices(); return ds.find(d => d.vendorId === 0x1FC9) || (ds.length === 1 ? ds[0] : null); }
async function findPort(){
  if (useUsb()) return findUsb();
  if (!('serial' in navigator)) return null;
  const ports = await navigator.serial.getPorts();
  let saved = null; try { saved = JSON.parse(localStorage.getItem('me442dash.portinfo') || 'null'); } catch(e){}
  return ports.find(p => { const i = p.getInfo(); return saved && i.usbVendorId === saved.usbVendorId && i.usbProductId === saved.usbProductId; })
      || ports.find(isEcuPort) || (ports.length === 1 ? ports[0] : null);
}
// Toolbar button: Disconnect while streaming; otherwise connect now (picker only if the browser has no allowed port yet).
async function userConnect(forcePicker){
  if (App.session && App.session.kind === 'ecu'){ await userDisconnect(); return; }
  if (!canConnect()){ toast('This browser cannot reach USB devices. Use Chrome (desktop or Android) or Edge.', true); return; }
  if (App.session) await closeSession();
  let port = forcePicker ? null : await findPort();
  if (!port){
    try { port = useUsb() ? await navigator.usb.requestDevice({ filters: ConnOpts.allPorts ? [] : [{ vendorId: 0x1FC9 }] })
                          : await navigator.serial.requestPort(ConnOpts.allPorts ? {} : { filters: [{ usbVendorId: 0x1FC9 }] }); }
    catch(e){ if (e.name !== 'NotFoundError') toast('Could not pick a port: ' + e.message, true); else if (!ConnOpts.allPorts) toast('No port picked. If the ECU is not listed, check the USB cable or use ▾ → "Show all serial ports".'); return; }
  }
  try { localStorage.setItem('me442dash.portinfo', JSON.stringify(port.getInfo ? port.getInfo() : { usbVendorId: port.vendorId, usbProductId: port.productId })); } catch(e){}
  Conn.want = true; Conn.attempt = 0; clearTimeout(Conn.timer); setAuto(true); unlockAudio(); updateConnectButton();
  await openPort(port, true);
}
async function userDisconnect(){
  Conn.want = false; setAuto(false); clearTimeout(Conn.timer);
  await closeSession(); setStatus('idle', 'Disconnected — plug in again or click Connect'); updateConnectButton();
}
async function openPort(port, interactive){
  if (Conn.busy || App.session) return; Conn.busy = true;
  const tr = port instanceof (window.USBDevice || class {}) ? new UsbTransport(port) : new SerialTransport(port), s = new EcuSession(tr, 'ecu');
  setStatus('connecting', 'Opening port…');
  try { await tr.open(ConnOpts.baud, b => s.onBytes(b), () => onSessionLost(s, 'lost')); }
  catch(e){
    Conn.busy = false;
    const busy = /open|busy|access|Network|InvalidState/i.test(e.name + e.message);
    console.warn('[ME442] open', e);
    try { await tr.close(); } catch(x){}
    if (interactive && busy) toast(tr instanceof UsbTransport ? 'USB device is busy — ' + e.message : 'COM port is busy — MEITE is probably connected. Disconnect MEITE; I will keep retrying.', true, 8000);
    setStatus('reconnecting', busy ? 'Port busy (MEITE?) — retrying' : 'Cannot open port — retrying');
    scheduleRetry(); return;
  }
  Conn.busy = false; Conn.attempt = 0;
  App.session = s; App.rawReset(); s.onStall = () => onSessionLost(s, 'stall');
  updateConnectButton(); s.start();
}
function onSessionLost(s, why){
  if (App.session !== s) return;
  App.session = null; s.closed = true; s.timers.forEach(clearInterval); s.tr.close().catch(() => {});
  tuneOnLost(); updateConnectButton(); stopMainLog();
  setStatus('reconnecting', why === 'stall' ? 'No data — reconnecting' : why === 'unplugged' ? 'ECU unplugged — waiting for USB' : 'Connection lost — reconnecting');
  scheduleRetry();
}
function scheduleRetry(){
  clearTimeout(Conn.timer);
  if (!Conn.want){ updateConnectButton(); return; }
  Conn.attempt++; Conn.timer = setTimeout(tryReconnect, Conn.attempt < 4 ? 700 : 2000);
}
async function tryReconnect(){
  if (!Conn.want || App.session || Conn.busy) return;
  const p = await findPort();
  if (!p){
    const any = useUsb() ? (await navigator.usb.getDevices()).length : 'serial' in navigator ? (await navigator.serial.getPorts()).length : 0;
    let ever = false; try { ever = !!localStorage.getItem('me442dash.portinfo'); } catch(e){}
    setStatus('reconnecting', any || ever ? 'Waiting for ECU — plug in USB' : useUsb() ? 'Plug in the ECU and tap Connect once to allow it' : 'Click Connect once to allow the ECU port');
    scheduleRetry(); return;
  }
  openPort(p, false);
}
// Called once at start-up: look for the ECU right away.
function autoConnectOnLoad(){
  if (!canConnect() || App.source === 'log') return;
  Conn.want = true; Conn.attempt = 0; updateConnectButton(); setStatus('reconnecting', 'Looking for the ECU…'); tryReconnect();
}
// plug-in / unplug events from whichever API is in use
function onEcuPlugged(){
  if (App.session && App.session.kind === 'ecu') return;
  if (App.source === 'log'){ toast('ECU plugged in — tap "Back to live" to connect.', false, 6000); return; }
  Conn.want = true; Conn.attempt = 0; clearTimeout(Conn.timer); updateConnectButton();
  setStatus('connecting', 'ECU plugged in — connecting…');
  setTimeout(async () => { if (App.session && App.session.kind === 'demo') await closeSession(); tryReconnect(); }, 250);
}
if (HAS_USB){
  navigator.usb.addEventListener('connect', () => { if (useUsb()) onEcuPlugged(); });
  navigator.usb.addEventListener('disconnect', e => { const s = App.session; if (s && s.kind === 'ecu' && s.tr.port === e.device) onSessionLost(s, 'unplugged'); });
}
if ('serial' in navigator){
  navigator.serial.addEventListener('connect', () => {
    if (useUsb()) return;
    if (App.session && App.session.kind === 'ecu') return;
    if (App.source === 'log'){ toast('ECU plugged in — click "Back to live" to connect.', false, 6000); return; }
    Conn.want = true; Conn.attempt = 0; clearTimeout(Conn.timer); updateConnectButton();
    setStatus('connecting', 'ECU plugged in — connecting…');
    const go = async () => { if (App.session && App.session.kind === 'demo') await closeSession(); tryReconnect(); };
    setTimeout(go, 250);   // give the USB CDC driver a moment to settle
  });
  navigator.serial.addEventListener('disconnect', e => { const s = App.session; if (s && s.kind === 'ecu' && s.tr.port === e.target) onSessionLost(s, 'unplugged'); });
}
async function startDemo(){
  if (App.session && App.session.kind === 'demo'){ await closeSession(); setStatus('idle', 'Demo stopped'); return; }
  if (Conn.want) await userDisconnect(); else await closeSession();
  const tr = new DemoEcu(), s = new EcuSession(tr, 'demo');
  await tr.open(0, b => s.onBytes(b));
  App.session = s; App.rawReset(); unlockAudio(); updateConnectButton(); s.start();
}
window.addEventListener('beforeunload', e => {
  if ([...Tables.values()].some(t => t.ramDirty)){ e.preventDefault(); e.returnValue = ''; return; }   // written to RAM but not burned
  if (App.session && App.session.kind === 'ecu') try { App.session.send(T_REQ, 0, 2, Uint8Array.of(0)); } catch(err){}
});

/* ── Data plumbing ──────────────────────────────────────────────────────── */
function adoptSchema(defs0, source){
  const plan = planDerived(defs0), defs = plan.defs, old = App.store;
  App.derivedFill = plan.fill; App.ext = new Float32Array(defs.length);
  const same = old && old.chans.length === defs.length && old.chans.every((c, k) => c.name === defs[k].name && c.type === defs[k].type);
  if (!same){ stopRecording(); App.store = new Store(defs, storeCapacity(defs.length)); App.markers = []; App.markAll = []; markersChanged(); }
  App.source = source; App.view.live = true; syncLiveButton();
  onStoreChanged();
}
/* Recompute every derived channel over the data already held (after Vehicle or Maths settings change).
   The ECU / log columns are copied as they are; derived ones (and maths channels) are rebuilt in a new store. */
function rebuildDerived(){
  const old = App.store; if (!old) return;
  const mathNames = new Set((Settings.math || []).map(m => m.name));
  const keep = old.chans.filter(c => !c.derived && !mathNames.has(c.name) && !(App.source === 'log' && DERIVED.some(D => D.name === c.name && D.name !== 'Marker' && D.name !== 'Boost (gauge)' && D.name !== 'AFR Error')));
  const plan = planDerived(keep.map(c => ({ name: c.name, id: c.id, type: c.type })));
  const st = new Store(plan.defs, old.cap), vals = new Float32Array(keep.length), ext = new Float32Array(plan.defs.length);
  App.rebuilding = true;
  try { for (let i = 0; i < old.n; i++){ const p = old.phys(i), t = old.t[p];
    for (let k = 0; k < keep.length; k++) vals[k] = keep[k].buf[p];
    st.push(t, plan.fill ? plan.fill(vals, ext, t) : vals); } } finally { App.rebuilding = false; }
  for (const c of st.chans){ const o = old.byName.get(c.name); if (o && o.step) c.step = true; }
  const sameCols = st.chans.length === old.chans.length && st.chans.every((c, k) => c.name === old.chans[k].name);
  if (App.source !== 'log'){ App.derivedFill = plan.fill; App.ext = ext; if (!sameCols) stopRecording(); }   // live: new columns → new log files
  App.store = st; onStoreChanged(); App.dirty = true;
}
function pushSample(t, vals0){
  const st = App.store; if (!st) return;
  const vals = App.derivedFill ? App.derivedFill(vals0, App.ext, t) : vals0;
  st.push(t, vals);
  if (App.recs.main || App.recs.user) recordSample(t, vals);
  if (App.source === 'ecu' || App.source === 'demo') try { AT.onSample(t); } catch(e){ console.error('[ME442] autotune', e); }
  App.dirty = true;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Logs folder (File System Access API), recording, log browser
   ═══════════════════════════════════════════════════════════════════════════ */
function idb(){ return new Promise((res, rej) => { const r = indexedDB.open('me442dash', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function idbGet(k){ try { const db = await idb(); return await new Promise(res => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); } catch(e){ return null; } }
async function idbSet(k, v){ try { const db = await idb(); await new Promise(res => { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = res; tx.onerror = res; }); } catch(e){} }
const FS = { dir: null, perm: 'none' };
async function initLogsDir(){
  // Phones (no folder picker): logs live in this app's private storage; the log browser can download / share them.
  if (!window.showDirectoryPicker && navigator.storage && navigator.storage.getDirectory){
    try { const root = await navigator.storage.getDirectory(); FS.dir = await root.getDirectoryHandle('Logs', { create: true }); FS.perm = 'granted'; FS.opfs = true;
      if (navigator.storage.persist) navigator.storage.persist().catch(() => {}); return; } catch(e){ console.warn('[ME442] app storage', e); }
  }
  const h = await idbGet('logsDir');
  if (h){ FS.dir = h; try { FS.perm = await h.queryPermission({ mode: 'readwrite' }); } catch(e){ FS.perm = 'prompt'; } }
}
async function ensureLogsDir(interactive){
  if (FS.opfs) return FS.dir;
  if (FS.dir && FS.perm === 'granted') return FS.dir;
  if (!interactive) return null;
  if (FS.dir){ try { FS.perm = await FS.dir.requestPermission({ mode: 'readwrite' }); } catch(e){} if (FS.perm === 'granted') return FS.dir; }
  return pickLogsDir();
}
async function pickLogsDir(){
  if (FS.opfs){ toast('On the phone, logs are kept in the app — open Logs to download or share them.'); return FS.dir; }
  if (!window.showDirectoryPicker){ toast('This browser cannot save into a folder — logs will be downloaded instead.', true); return null; }
  try {
    const h = await showDirectoryPicker({ id: 'me442logs', mode: 'readwrite', startIn: 'documents' });
    FS.dir = h; FS.perm = 'granted'; await idbSet('logsDir', h); toast('Logs folder: ' + h.name); return h;
  } catch(e){ return null; }
}
const csvName = c => (/[",]/.test(c.name) ? '"' + c.name.replace(/"/g, '""') + '"' : c.name) + (c.id !== null ? ` [${c.id}]` : '');
/* Two recorders share every sample and run independently:
     main — always on while the engine runs: Logs/Main/<date>/ME442 <date> <time>.csv, a new file every
            Settings.logSplitMin minutes (no gap between files), closed 15 s after the engine stops.
     user — the Rec button: Logs/User/USER LOG <date> <time>.csv, until you press Stop.
   Rows are held in memory until the logs folder is writable, so nothing is lost if the browser still needs
   permission for the folder; data is committed to disk every 15 s so a crash or closed tab loses little. */
App.recs = { main: null, user: null }; App.recBacklog = [];
const dateParts = () => { const d = new Date(), p = v => String(v).padStart(2, '0'); return [`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`, `${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`]; };
function newRec(kind, part){
  const [date, time] = dateParts();
  const name = kind === 'user' ? `USER LOG ${date} ${time}.csv` : `ME442 ${date} ${time}.csv`;
  const header = 'Time (s),' + App.store.chans.map(csvName).join(',') + '\n';
  return { kind, name, sub: kind === 'user' ? ['User'] : ['Main', date], part: part || 1, t0: null, n: 0, buf: [], pending: [header], pendingBytes: header.length,
           started: Date.now(), fh: null, writable: null, written: 0, lastCommit: Date.now(), flushing: false, path: null };
}
function recRow(r, t, vals){
  if (r.t0 === null) r.t0 = t;
  let line = (t - r.t0).toFixed(3);
  for (let k = 0; k < vals.length; k++){ const v = vals[k]; line += ',' + (isFinite(v) ? +v.toPrecision(7) : ''); }
  r.buf.push(line); r.n++;
}
function recordSample(t, vals){
  const m = App.recs.main, u = App.recs.user;
  if (m){
    if (m.t0 !== null && t - m.t0 >= (Settings.logSplitMin || 10) * 60){   // roll over to the next file on this sample
      const next = newRec('main', m.part + 1); App.recs.main = next; finishRec(m); recRow(next, t, vals);
    } else recRow(m, t, vals);
  }
  if (u) recRow(u, t, vals);
}
function logsDirReady(){ return FS.dir && FS.perm === 'granted' ? FS.dir : null; }
async function flushRec(r, final){
  if (r.flushing) return; r.flushing = true;
  try {
    if (r.buf.length){ const txt = r.buf.join('\n') + '\n'; r.buf = []; r.pending.push(txt); r.pendingBytes += txt.length; }
    if (!r.writable){ const dir = logsDirReady();
      if (dir){ let d = dir; for (const sub of r.sub) d = await d.getDirectoryHandle(sub, { create: true });
        r.fh = await d.getFileHandle(r.name, { create: true }); r.writable = await r.fh.createWritable(); r.lastCommit = Date.now(); r.path = [dir.name, ...r.sub, r.name].join('/'); } }
    if (r.writable && r.pending.length){ const txt = r.pending.join(''); r.pending = []; r.pendingBytes = 0; await r.writable.write(txt); r.written += txt.length; }
    if (r.writable && !final && Date.now() - r.lastCommit > 15000){   // commit to disk regularly
      await r.writable.close(); r.writable = await r.fh.createWritable({ keepExistingData: true });
      const f = await r.fh.getFile(); await r.writable.seek(f.size); r.lastCommit = Date.now();
    }
  } catch(e){ console.warn('[ME442] log write', e); }
  r.flushing = false;
}
async function finishRec(r, reason){
  while (r.flushing) await new Promise(res => setTimeout(res, 20));
  await flushRec(r, true);
  if (r.writable){ try { await r.writable.close(); } catch(e){} r.writable = null; r.done = true;
    if (r.kind === 'user') toast(`Saved USER LOG (${r.n.toLocaleString()} samples) → ${r.path}${reason ? ' — ' + reason : ''}`); }
  else if (r.kind === 'user'){ download(new Blob(r.pending, { type: 'text/csv' }), r.name); r.done = true; }
  else if (r.n > 0 && !App.recBacklog.includes(r)) App.recBacklog.push(r);   // main log, folder not writable yet: keep it until it is
  let mem = App.recBacklog.reduce((n, x) => n + x.pendingBytes, 0);
  while (mem > 400e6 && App.recBacklog.length > 1){ mem -= App.recBacklog.shift().pendingBytes; }
  updateRecUi();
}
setInterval(async () => {
  for (const r of [App.recs.main, App.recs.user]) if (r) flushRec(r, false);
  if (App.recBacklog.length && logsDirReady()){ const list = App.recBacklog.slice();
    for (const r of list){ await flushRec(r, true); if (r.writable){ try { await r.writable.close(); } catch(e){} r.writable = null; App.recBacklog.splice(App.recBacklog.indexOf(r), 1); } }
    updateRecUi(); }
}, 1000);
async function startUserLog(){
  if (App.recs.user) return;
  if (!App.store || App.source === 'log'){ toast('Connect to the ECU to record.'); return; }
  const dir = await ensureLogsDir(true);
  App.recs.user = newRec('user'); updateRecUi();
  toast(dir ? `USER LOG recording → ${dir.name}/User/${App.recs.user.name}` : 'USER LOG recording (no logs folder — it will download when you stop)');
}
async function stopUserLog(reason){ const r = App.recs.user; if (!r) return; App.recs.user = null; updateRecUi(); await finishRec(r, reason); }
function toggleUserLog(){ return App.recs.user ? stopUserLog() : startUserLog(); }
async function stopMainLog(){ const r = App.recs.main; if (!r) return; App.recs.main = null; updateRecUi(); await finishRec(r); }
// Close both, e.g. when the channel list changes or a log file is opened for viewing.
async function stopRecording(){ await Promise.all([stopMainLog(), stopUserLog()]); }
// Main log: starts 2 s after the engine is running (fresh data, rpm above the threshold), ends 15 s after it stops.
let engineOnSince = 0, engineOffSince = 0;
function autoRecordTick(){
  const live = App.store && App.session && (App.source === 'ecu' || (App.source === 'demo' && App.allowDemoLogs));
  const now = performance.now(), last = App.reportTimes.length ? App.reportTimes[App.reportTimes.length - 1] : 0;
  const rpm = live ? App.store.byName.get('RPM') : null, running = !!rpm && now - last < 1500 && rpm.last > Settings.runRpm;
  if (running){ engineOffSince = 0; if (!engineOnSince) engineOnSince = now;
    if (Settings.autoRecord && !App.recs.main && now - engineOnSince > 2000){ App.recs.main = newRec('main'); updateRecUi(); } }
  else { engineOnSince = 0; if (!engineOffSince) engineOffSince = now; if (App.recs.main && (!live || now - engineOffSince > 15000)) stopMainLog(); }
  if (App.recs.main && !Settings.autoRecord) stopMainLog();
}
function updateRecUi(){
  const m = App.recs.main, u = App.recs.user, b = $('btnRecord'), h = $('hudRec');
  b.classList.toggle('on', !!u); b.textContent = u ? '■ Stop user log' : '● User log';
  const mm = r => { const s = Math.floor((Date.now() - r.started) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const waiting = (m && !m.writable && !logsDirReady()) || App.recBacklog.length;
  h.classList.toggle('rec', !!u); h.classList.toggle('logwarn', !!waiting); h.textContent = '';
  if (u){ h.appendChild(el('i')); h.appendChild(document.createTextNode(`USER LOG ${mm(u)}`)); }
  const main = m ? `LOG ${m.part > 1 ? '#' + m.part + ' ' : ''}${mm(m)}` : Settings.autoRecord ? 'LOG ready' : 'LOG off';
  if (!u || m) h.appendChild(el('span', 'mlog', (u ? ' · ' : '') + main + (waiting ? ' ⚠' : '')));
  h.title = [u ? `User log: ${u.path || '(not saved yet) ' + u.name} · ${u.n.toLocaleString()} samples` : '',
    m ? `Main log: ${m.path || '(waiting for folder access) ' + m.name} · ${m.n.toLocaleString()} samples` : Settings.autoRecord ? 'Main log starts by itself when the engine runs' : 'Main logging is off (Settings)',
    waiting ? 'Logs folder needs permission — click here to allow' : ''].filter(Boolean).join('\n');
}
/* ── Keep the screen on while the ECU is connected (Screen Wake Lock) ─── */
const Wake = { lock: null, busy: false };
async function wakeTick(){
  const want = Settings.keepAwake !== false && !!App.session && App.session.kind === 'ecu' && document.visibilityState === 'visible';
  if (!want) Wake.denied = false;   // try again on the next connection
  if (want && !Wake.lock && !Wake.busy && !Wake.denied && navigator.wakeLock){
    Wake.busy = true;
    try { const l = await navigator.wakeLock.request('screen'); Wake.lock = l; l.addEventListener('release', () => { if (Wake.lock === l) Wake.lock = null; }); } catch(e){ if (e && e.name === 'NotAllowedError') Wake.denied = true; }
    Wake.busy = false;
  } else if (!want && Wake.lock){ const l = Wake.lock; Wake.lock = null; try { await l.release(); } catch(e){} }
}
setInterval(wakeTick, 2000); document.addEventListener('visibilitychange', wakeTick);
/* ── Raw capture ────────────────────────────────────────────────────────── */
App.rawReset = function(){ App.raw = []; App.rawBytes = 0; App.frameLog = []; App.selFrame = null; App.reportTimes = []; };
function recordRaw(dir, t, bytes){
  App.raw.push({ dir, t, b: bytes.slice() }); App.rawBytes += bytes.length + 13;
  while (App.rawBytes > 48e6 && App.raw.length > 1){ const x = App.raw.shift(); App.rawBytes -= x.b.length + 13; }
}
async function saveRaw(){
  if (!App.raw.length){ toast('Nothing captured yet — connect first.'); return; }
  const parts = [new TextEncoder().encode('MEDASHRAW1\n')];
  for (const r of App.raw){ const h = new DataView(new ArrayBuffer(13)); h.setUint8(0, r.dir); h.setFloat64(1, r.t, true); h.setUint32(9, r.b.length, true); parts.push(h.buffer, r.b); }
  const blob = new Blob(parts, { type: 'application/octet-stream' }), name = `ME442 raw ${stamp()}.medraw`;
  const dir = await ensureLogsDir(true);
  if (dir){ try { const fh = await dir.getFileHandle(name, { create: true }), w = await fh.createWritable(); await w.write(blob); await w.close(); toast(`Saved ${dir.name}/${name}`); return; } catch(e){} }
  download(blob, name);
}
function loadRaw(buf, name){
  const u8 = new Uint8Array(buf), magic = new TextDecoder().decode(u8.subarray(0, 11));
  const s = new EcuSession({ write: async () => {}, close: async () => {} }, 'replay');
  App.rawReset();
  if (magic === 'MEDASHRAW1\n'){
    const dv = new DataView(buf); let o = 11;
    while (o + 13 <= u8.length){ const dir = dv.getUint8(o), t = dv.getFloat64(o + 1, true), n = dv.getUint32(o + 9, true); o += 13; const b = u8.subarray(o, o + n); o += n;
      if (dir === 0) s.parser.push(b, t); else logFrame('tx', b, t); App.raw.push({ dir, t, b: b.slice() }); }
  } else { let t = 0; for (let p = 0; p < u8.length; p += 256){ s.parser.push(u8.subarray(p, p + 256), t); t += 0.01; } }
  if (!s.schema || !App.store || !App.store.n){ toast('No live-data frames found in ' + name, true); return false; }
  App.source = 'log'; App.logName = name; setStatus('log', 'Replay: ' + name);
  App.view.live = false; App.view.span = 'all'; App.view.end = App.store.tMax(); syncLiveButton(); syncSpanSeg(); App.dirty = true;
  return true;
}
function parseCsvLine(line){
  if (line.indexOf('"') < 0) return line.split(',');
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++){ const ch = line[i];
    if (q){ if (ch === '"'){ if (line[i + 1] === '"'){ cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ','){ out.push(cur); cur = ''; } else cur += ch; }
  out.push(cur); return out;
}
// Fast path for plain numeric rows (what this app writes): parses the numbers straight out of the line,
// with no per-field strings. About 3× quicker than split + parseFloat on an hour-long log. Returns the field count.
function parseNumRow(line, out){
  let n = 0, i = 0; const L = line.length;
  while (i <= L && n < out.length){
    let j = i, neg = false, v = 0, ok = false;
    let c = line.charCodeAt(j);
    if (c === 45){ neg = true; c = line.charCodeAt(++j); } else if (c === 43) c = line.charCodeAt(++j);
    while (c >= 48 && c <= 57){ v = v * 10 + (c - 48); ok = true; c = line.charCodeAt(++j); }
    if (c === 46){ let s = 0.1; c = line.charCodeAt(++j); while (c >= 48 && c <= 57){ v += (c - 48) * s; s *= 0.1; ok = true; c = line.charCodeAt(++j); } }
    if (c === 101 || c === 69){ let e = 0, en = false; c = line.charCodeAt(++j); if (c === 45){ en = true; c = line.charCodeAt(++j); } else if (c === 43) c = line.charCodeAt(++j);
      while (c >= 48 && c <= 57){ e = e * 10 + (c - 48); c = line.charCodeAt(++j); } v *= Math.pow(10, en ? -e : e); }
    let k = j; while (k < L && line.charCodeAt(k) !== 44) k++;
    out[n++] = ok && k === j ? (neg ? -v : v) : k > i ? parseFloat(line.slice(i, k)) : NaN;   // anything unusual (spaces, nan…): let parseFloat decide
    i = k + 1;
  }
  return n;
}
function loadCsv(text, name){
  const lines = text.split(/\r?\n/).filter(l => l.length && l[0] !== '#');
  if (lines.length < 2){ toast('That CSV has no data rows.', true); return false; }
  const head = parseCsvLine(lines[0]);
  let tCol = head.findIndex(h => /^\s*time/i.test(h)); if (tCol < 0) tCol = 0;
  const cols = [], defs = [];
  head.forEach((h, k) => { if (k === tCol) return; const m = h.trim().match(/^(.*?)\s*\[(\d+)\]$/); defs.push({ name: m ? m[1] : h.trim(), id: m ? +m[2] : null, type: 0 }); cols.push(k); });
  const tScale = /\bms\b|\(ms\)/i.test(head[tCol]) ? 0.001 : 1;
  App.markAll = [];   // an older log without a Marker column gets a flat one
  const plan = planDerived(defs), ext = new Float32Array(plan.defs.length);
  const st = new Store(plan.defs, lines.length), vals = new Float32Array(defs.length); let last = -Infinity;
  const row = new Float64Array(head.length);
  for (let r = 1; r < lines.length; r++){
    const line = lines[r]; let t;
    if (line.indexOf('"') < 0){ row.fill(NaN); parseNumRow(line, row); t = row[tCol] * tScale; for (let k = 0; k < cols.length; k++) vals[k] = row[cols[k]]; }
    else { const f = parseCsvLine(line); t = parseFloat(f[tCol]) * tScale; for (let k = 0; k < cols.length; k++){ const v = parseFloat(f[cols[k]]); vals[k] = isFinite(v) ? v : NaN; } }
    if (!isFinite(t)) continue; if (t <= last) t = last + 1e-4; last = t;
    st.push(t, plan.fill ? plan.fill(vals, ext, t) : vals);
  }
  App.derivedFill = null;
  // integer-looking channels are steps (states/counters)
  for (const c of st.chans){ if (c.kind === 'state' || c.kind === 'count') c.step = true; }
  App.markers = markersFromStore(st); App.markAll = App.markers.slice(); markersChanged();
  App.store = st; App.source = 'log'; App.logName = name; App.ecuText = `${defs.length} channels · ${st.n.toLocaleString()} samples`;
  setStatus('log', 'Log: ' + name);
  App.view.live = false; App.view.span = 'all'; App.view.end = st.tMax(); syncLiveButton(); syncSpanSeg();
  onStoreChanged(); return true;
}
async function leaveLiveForLog(){
  await stopRecording();
  if (Conn.want){ Conn.want = false; setAuto(false); clearTimeout(Conn.timer); }
  await closeSession();
}
async function openLogFile(file){
  await leaveLiveForLog();
  const ok = /\.(medraw|bin)$/i.test(file.name) ? loadRaw(await file.arrayBuffer(), file.name) : loadCsv(await file.text(), file.name);
  if (ok) toast(`Opened ${file.name}${App.markers.length ? ' · ' + App.markers.length + ' markers ( [ ] to step )' : ''} — click "Back to live" to reconnect.`);
  updateConnectButton(); closeModal();
}
/* A drive that ran longer than the split time is saved as consecutive main-log parts (same channels, no gap).
   Open them as one log: each part's time column restarts at 0, so it is shifted to continue the previous part. */
async function openDrive(files){
  await leaveLiveForLog();
  const texts = await Promise.all(files.map(f => f.text()));
  const out = []; let head = null, off = 0;
  for (const txt of texts){
    const lines = txt.split(/\r?\n/); if (!lines.length) continue;
    if (head === null){ head = lines[0]; out.push(head); }
    else if (lines[0] !== head){ toast('The parts have different channels — opened up to the change.', true); break; }
    let last = NaN, prev = NaN;
    for (let i = 1; i < lines.length; i++){ const L = lines[i]; if (!L || L[0] === '#') continue;
      const c = L.indexOf(','), t = parseFloat(c < 0 ? L : L.slice(0, c)); if (!isFinite(t)) continue;
      out.push((t + off).toFixed(3) + (c < 0 ? '' : L.slice(c))); prev = last; last = t; }
    if (isFinite(last)) off += last + (isFinite(prev) && last > prev ? last - prev : 0.1);
  }
  const name = files[0].name.replace(/\.csv$/i, '') + ` (whole drive, ${files.length} parts)`;
  if (loadCsv(out.join('\n'), name)) toast(`Opened ${files.length} parts as one drive (${fmtTime(off, 1)})${App.markers.length ? ' · ' + App.markers.length + ' markers' : ''} — click "Back to live" to reconnect.`);
  updateConnectButton(); closeModal();
}

/* ═══════════════════════════════════════════════════════════════════════════
   Panels: time plots, 2D maps, 3D, gauges
   ═══════════════════════════════════════════════════════════════════════════ */
let FONT = null; const font = (px = 11) => (FONT || (FONT = getComputedStyle(document.body).fontFamily), px + 'px ' + FONT);
const RPM_BINS = [500,800,1400,1800,2000,2600,3100,3700,4300,4900,5400,6000,6500,7000,7200,7500];
const LOAD_BINS = [25,35,40,45,55,67,80,90,100,115,130,145,160,175,190,205];
const TPS_BINS = [0,2,5,10,15,20,30,40,50,60,70,80,90,100];
const VIRIDIS = [[68,1,84],[72,40,120],[62,74,137],[49,104,142],[38,130,142],[31,158,137],[53,183,121],[110,206,88],[181,222,43],[253,231,37]];
function cmapRGB(t, diverging){
  if (!isFinite(t)) return [80, 80, 80];
  t = Math.max(0, Math.min(1, t));
  if (diverging){ const A = [56,120,220], M = [96,99,106], B = [226,72,72]; const [p, q, u] = t < 0.5 ? [A, M, t * 2] : [M, B, (t - 0.5) * 2]; return p.map((v, i) => Math.round(v + (q[i] - v) * u)); }
  const x = t * (VIRIDIS.length - 1), i = Math.min(VIRIDIS.length - 2, Math.floor(x)), u = x - i;
  return VIRIDIS[i].map((v, k) => Math.round(v + (VIRIDIS[i + 1][k] - v) * u));
}
const rgb = a => `rgb(${a[0]},${a[1]},${a[2]})`;
const lum = a => (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) / 255;
function niceStep(range, target){ const raw = range / Math.max(1, target), p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
function niceTimeStep(span, maxTicks){ for (const s of [0.1,0.2,0.5,1,2,5,10,15,30,60,120,300,600,900,1800,3600]) if (span / s <= Math.max(2, maxTicks)) return s; return 7200; }
function fmtTime(t, step){
  const neg = t < -1e-9; t = Math.abs(t); let m = Math.floor(t / 60), s = t - m * 60, ss;
  if (step < 1){ ss = s.toFixed(1); if (ss === '60.0'){ m++; ss = '0.0'; } ss = ss.padStart(4, '0'); }
  else { let si = Math.round(s); if (si === 60){ m++; si = 0; } ss = String(si).padStart(2, '0'); }
  return (neg ? '-' : '') + m + ':' + ss;
}
// Canvas resolution is capped at 2× : above that nobody can see the difference, but it costs ~70 % more pixels per frame.
function sizeCanvas(cv, maxDpr){
  const dpr = Math.min(devicePixelRatio || 1, maxDpr || 2), W = cv.clientWidth, H = cv.clientHeight;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)){ cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return [ctx, W, H];
}
// Min / max of samples i0..i1, read from the store's 256- and 16-sample block summaries wherever a whole block fits.
function rangeMinMax(st, c, i0, i1){
  let lo = Infinity, hi = -Infinity, p = st.phys(i0), i = i0; const b = c.buf, cap = st.cap;
  while (i <= i1){
    let a, z, n;
    if ((p & 255) === 0 && i + 255 <= i1){ const k = p >> 8; a = c.mn2[k]; z = c.mx2[k]; n = 256; }
    else if ((p & 15) === 0 && i + 15 <= i1){ const k = p >> 4; a = c.mn1[k]; z = c.mx1[k]; n = 16; }
    else { a = z = b[p]; n = 1; }
    if (a < lo) lo = a; if (z > hi) hi = z;
    i += n; p += n; if (p >= cap) p -= cap;
  }
  return [lo, hi];
}
// Min / max per pixel column (raw units). Blocks are used once one is far narrower than a pixel, so the cost
// tracks the plot width rather than the number of samples on screen.
let COL_MN = new Float32Array(2048), COL_MX = new Float32Array(2048);
function columnMinMax(st, c, i0, i1, t0, sx, ncol){
  if (COL_MN.length < ncol){ COL_MN = new Float32Array(ncol); COL_MX = new Float32Array(ncol); }
  const mn = COL_MN, mx = COL_MX; mn.fill(Infinity, 0, ncol); mx.fill(-Infinity, 0, ncol);
  const spp = (i1 - i0 + 1) / ncol, L2 = spp >= 512, L1 = spp >= 32, t = st.t, b = c.buf, cap = st.cap, last = ncol - 1;
  let p = st.phys(i0), i = i0;
  while (i <= i1){
    let a, z, n;
    if (L2 && (p & 255) === 0 && i + 255 <= i1){ const k = p >> 8; a = c.mn2[k]; z = c.mx2[k]; n = 256; }
    else if (L1 && (p & 15) === 0 && i + 15 <= i1){ const k = p >> 4; a = c.mn1[k]; z = c.mx1[k]; n = 16; }
    else { a = z = b[p]; n = 1; }
    if (a <= z){ let x = Math.floor((t[p] - t0) * sx); if (x < 0) x = 0; else if (x > last) x = last; if (a < mn[x]) mn[x] = a; if (z > mx[x]) mx[x] = z; }
    i += n; p += n; if (p >= cap) p -= cap;
  }
  return [mn, mx];
}
// Many small squares coloured by a 0..1 value (fs) or one colour: counting-sorted into colour buckets so the
// canvas switches fill colour a few dozen times instead of once per point.
function drawBuckets(ctx, xs, ys, fs, n, size, div, solid){
  const h = size / 2;
  if (!fs){ ctx.fillStyle = solid || '#338ced'; ctx.beginPath(); for (let k = 0; k < n; k++) ctx.rect(xs[k] - h, ys[k] - h, size, size); ctx.fill(); return; }
  const NB = 48, start = new Uint32Array(NB + 1), bk = new Uint8Array(n), order = new Uint32Array(n);
  for (let k = 0; k < n; k++){ let f = fs[k]; f = f !== f || f < 0 ? 0 : f > 1 ? 1 : f; const q = Math.round(f * (NB - 1)); bk[k] = q; start[q + 1]++; }
  for (let q = 1; q <= NB; q++) start[q] += start[q - 1];
  const fill = start.slice(0, NB); for (let k = 0; k < n; k++) order[fill[bk[k]]++] = k;
  for (let q = 0; q < NB; q++){ const a = start[q], e = start[q + 1]; if (a === e) continue;
    ctx.fillStyle = rgb(cmapRGB(q / (NB - 1), div)); ctx.beginPath();
    for (let j = a; j < e; j++){ const k = order[j]; ctx.rect(xs[k] - h, ys[k] - h, size, size); } ctx.fill(); }
}
function viewRange(){
  const st = App.store, v = App.view;
  if (!st || !st.n) return [0, v.span === 'all' ? 30 : v.span];
  const lo = st.tMin(), hi = st.tMax(), span = v.span === 'all' ? Math.max(1, hi - lo) : v.span;
  if (hi - lo <= span) return [lo, lo + span];
  const end = v.live ? hi : Math.max(lo + span, Math.min(hi, v.end));
  return [end - span, end];
}
function clampEnd(end){ const st = App.store; if (!st || !st.n) return end; const span = App.view.span === 'all' ? st.tMax() - st.tMin() : App.view.span; return Math.max(st.tMin() + span, Math.min(st.tMax(), end)); }
function cursorIn(){ const st = App.store, t = App.cursorT; return st && st.n && t !== null && t >= st.tMin() - 0.05 && t <= st.tMax() + 0.6 ? t : null; }
function chanOf(name){ return App.store ? App.store.byName.get(name) || null : null; }
function nearestIdx(bins, v){ let lo = 0, hi = bins.length - 1; if (v <= bins[0]) return 0; if (v >= bins[hi]) return hi;
  while (hi - lo > 1){ const m = (lo + hi) >> 1; if (bins[m] <= v) lo = m; else hi = m; } return v - bins[lo] < bins[hi] - v ? lo : hi; }
function fracIdx(bins, v){ const n = bins.length; if (v <= bins[0]) return 0; if (v >= bins[n - 1]) return n - 1;
  let lo = 0, hi = n - 1; while (hi - lo > 1){ const m = (lo + hi) >> 1; if (bins[m] <= v) lo = m; else hi = m; } return lo + (v - bins[lo]) / (bins[hi] - bins[lo]); }
function autoBins(c, n = 12){
  const st = App.store; let lo = Infinity, hi = -Infinity;
  if (st && c) for (let i = 0; i < st.n; i++){ const v = c.buf[st.phys(i)]; if (v < lo) lo = v; if (v > hi) hi = v; }
  if (!isFinite(lo)) return null; if (hi - lo < 1e-6){ lo -= 1; hi += 1; }
  const step = niceStep(hi - lo, n), a = Math.floor(lo / step) * step, out = [];
  for (let v = a; v <= hi + step * 0.5 && out.length < 40; v += step) out.push(+v.toPrecision(10));
  return out.length >= 2 ? out : null;
}
function defaultBins(c){
  if (!c) return null;
  if (c.kind === 'rpm' && c.name === 'RPM') return RPM_BINS;
  if (c.name === 'MAP' || c.name === 'Primary Load') return LOAD_BINS;
  if (c.name === 'TPS') return TPS_BINS;
  return autoBins(c);
}
const panelTypes = {};
let panelSeq = 0;

class Panel {
  constructor(spec){
    this.spec = spec; this.id = spec.id || (spec.id = uid()); this.seq = ++panelSeq;
    this.el = el('div', 'panel p-' + (spec.type || 'x')); this.head = el('div', 'phead'); this.body = el('div', 'pbody'); this.grip = el('div', 'pgrip');
    this.el.append(this.head, this.body, this.grip); this.el._panel = this;
    const fs = el('button', 'fsbtn', '⛶'); fs.title = 'Full screen (Esc to leave)'; fs.onclick = e => { e.stopPropagation(); toggleFullPanel(this); }; this.el.appendChild(fs);
    this.needs = true; this.visible = true;
    this.wireCommon();
  }
  applySize(){ const cols = App.cur.cols; this.el.style.gridColumn = `span ${Math.min(this.spec.span || 1, cols)}`; this.el.style.height = (this.spec.h || 220) + 'px'; this.needs = true; }
  headCommon(extra){
    this.head.textContent = '';
    const grab = el('span', 'grab', '⠿'); grab.title = 'Drag to move'; grab.draggable = true;
    grab.addEventListener('dragstart', e => { e.dataTransfer.setData('text/me442-panel', this.id); e.dataTransfer.effectAllowed = 'move'; });
    const ttl = el('span', 'ttl', this.spec.title || 'Panel'); ttl.title = 'Click to rename';
    ttl.onclick = async () => { const v = await askText('Panel name', this.spec.title || ''); if (v !== null){ this.spec.title = v; viewChanged(); this.buildHead(); } };
    const tools = el('span', 'tools');
    if (extra) for (const b of extra) tools.appendChild(b);
    const menu = el('button', 'ghost', '⋯'); menu.title = 'Panel options'; menu.onclick = e => this.menu(e.currentTarget);
    const x = el('button', 'ghost', '✕'); x.title = 'Remove panel'; x.onclick = () => removePanel(this);
    tools.append(menu, x);
    this.head.append(grab, ttl, tools);
  }
  menuCommon(p){
    const sp = this.spec, cols = App.cur.cols;
    const row = (label, opts, cur, fn) => { const l = el('label', null, label), s = el('div', 'seg');
      for (const [v, t] of opts){ const b = el('button', cur === v ? 'sel' : '', t); b.onclick = () => { fn(v); closePops(); }; s.appendChild(b); } l.appendChild(s); p.appendChild(l); };
    row('Width', [[1, '1 col'], [2, '2 col'], [3, '3 col']].filter(o => o[0] <= Math.max(cols, 1) || o[0] === sp.span), Math.min(sp.span || 1, cols), v => { sp.span = v; this.applySize(); viewChanged(); });
    row('Height', [[160, 'S'], [240, 'M'], [360, 'L'], [520, 'XL']], null, v => { sp.h = v; this.applySize(); viewChanged(); });
    p.appendChild(el('hr'));
    const mi = (t, fn, cls) => { const b = el('button', 'mi' + (cls ? ' ' + cls : ''), t); b.onclick = () => { closePops(); fn(); }; p.appendChild(b); };
    mi('Move earlier', () => movePanel(this, -1)); mi('Move later', () => movePanel(this, 1));
    mi('Duplicate', () => { const c = JSON.parse(JSON.stringify(sp)); c.id = uid(); c.title = (c.title || '') + ' copy'; const i = App.cur.panels.indexOf(sp); App.cur.panels.splice(i + 1, 0, c); viewChanged(); buildWork(); });
    mi('Remove panel', () => removePanel(this), 'dim');
  }
  menu(anchor){ const p = openPop(anchor); p.appendChild(el('h4', null, this.spec.title || 'Panel')); this.menuCommon(p); placePop(p, anchor); }
  wireCommon(){
    this.grip.addEventListener('pointerdown', e => {
      e.preventDefault(); this.grip.setPointerCapture(e.pointerId); const y0 = e.clientY, h0 = this.spec.h || 220;
      const mv = ev => { this.spec.h = Math.max(90, Math.min(1600, Math.round(h0 + ev.clientY - y0))); this.el.style.height = this.spec.h + 'px'; this.needs = true; App.dirty = true; };
      const up = () => { this.grip.removeEventListener('pointermove', mv); this.grip.removeEventListener('pointerup', up); viewChanged(); };
      this.grip.addEventListener('pointermove', mv); this.grip.addEventListener('pointerup', up);
    });
    this.el.addEventListener('dragover', e => {
      const t = e.dataTransfer.types;
      if (t.includes('text/me442-chan') && this.acceptsChannel){ e.preventDefault(); this.el.classList.add('drop'); }
      else if (t.includes('text/me442-panel')){ e.preventDefault(); this.el.classList.add('dragover-before'); }
    });
    this.el.addEventListener('dragleave', () => this.el.classList.remove('drop', 'dragover-before'));
    this.el.addEventListener('drop', e => {
      this.el.classList.remove('drop', 'dragover-before');
      const ch = e.dataTransfer.getData('text/me442-chan'), pid = e.dataTransfer.getData('text/me442-panel');
      if (ch && this.acceptsChannel){ e.preventDefault(); this.addChannel(ch); }
      else if (pid && pid !== this.id){ e.preventDefault(); const A = App.cur.panels, from = A.findIndex(s => s.id === pid); if (from < 0) return;
        const [m] = A.splice(from, 1); A.splice(A.indexOf(this.spec), 0, m); viewChanged(); buildWork(); }
    });
    this.el.addEventListener('pointerdown', () => setTarget(this), true);
  }
  onStore(){ this.needs = true; this.buildHead(); }
  refresh(){} draw(){} destroy(){}
}

// Fixed display ranges for some kinds of channel (display units): vehicle speed 0–150 mph (0–240 km/h), AFR 10–20.
function kindRange(c){
  if (!c || UNITS === 'raw') return null;
  if (c.kind === 'speed') return UNITS === 'imperial' ? [0, 150] : [0, 240];
  if (c.kind === 'afr') return [10, 20];
  return null;
}
/* ── Time plot (strip chart) with automatic dual Y axes ─────────────────── */
class StripPanel extends Panel {
  constructor(spec){
    super(spec); this.acceptsChannel = true;
    spec.traces = spec.traces || []; spec.yL = spec.yL || { mode: 'auto' }; spec.yR = spec.yR || { mode: 'auto' };
    if (spec.dots === undefined) spec.dots = true; if (spec.bands === undefined) spec.bands = true;
    this.cv = el('canvas'); this.ov = el('canvas', 'ov'); this.body.append(this.cv, this.ov); this.lastRanges = null; this.stamp = 0;
    this.buildHead(); this.wirePlot();
  }
  traceColor(tr, k){ if (!tr.color) tr.color = this.freeColor(); return tr.color; }
  freeColor(){ const used = new Set(this.spec.traces.map(t => t.color)); return PALETTE.find(c => !used.has(c)) || PALETTE[this.spec.traces.length % 8]; }
  present(){ return this.spec.traces.filter(t => !App.store || chanOf(t.name)); }
  buildHead(){
    const fz = el('button', 'ghost', this.isFrozen() ? 'Y frozen' : 'Y auto');
    fz.title = 'Toggle Y autoscale / freeze'; fz.onclick = () => this.toggleFreeze();
    this.headCommon([fz]); this.chips = [];
    const traces = this.present();
    this.axrow = el('div', 'axrow'); this.lbox = el('div', 'axgrp l'); this.rbox = el('div', 'axgrp r hidden');
    const ll = el('span', 'axlbl', '◀ LEFT'), rl = el('span', 'axlbl', 'RIGHT ▶'); ll.title = 'Traces on the left axis'; rl.title = 'Traces on the right axis';
    this.lbox.appendChild(ll); this.rbox.appendChild(rl); this.rlbl = rl; this.axrow.append(this.lbox, this.rbox); this.head.append(this.axrow);
    traces.forEach(tr => {
      const chip = el('span', 'chip'), lk = el('span', 'lk'), v = el('span', 'cv', '—'), n = el('span', 'cn', tr.name), ax = el('span', 'ax', 'A'), x = el('button', 'cx', '✕');
      lk.style.color = this.traceColor(tr); lk.title = 'Change colour'; lk.onclick = e => colorPop(e.currentTarget, tr.color, c => { tr.color = c; lk.style.color = c; chip.style.setProperty('--tc', c); viewChanged(); this.needs = true; });
      ax.title = 'Axis: auto → pin left → pin right (click to change)'; ax.onclick = () => { tr.axis = tr.axis === 'L' ? 'R' : tr.axis === 'R' ? 'auto' : 'L'; viewChanged(); this.needs = true; };
      x.title = 'Remove ' + tr.name; x.onclick = () => { this.spec.traces.splice(this.spec.traces.indexOf(tr), 1); viewChanged(); this.buildHead(); this.needs = true; refreshChannelList(true); };
      chip.classList.add('colored'); chip.style.setProperty('--tc', tr.color); chip.classList.toggle('off', !!tr.hidden);
      const sm = el('span', 'sm'); sm.title = 'Smoothed — right-click to change';
      chip.title = 'Click: show / hide this trace · Right-click: limits, smoothing, colour';
      chip.onclick = e => { if (e.target.closest('.lk,.ax,.cx')) return; this.toggleTrace(tr); };
      chip.oncontextmenu = e => { e.preventDefault(); this.traceMenu(tr, e.clientX, e.clientY, null); };
      chip.append(lk, v, n, sm, ax, x); this.lbox.appendChild(chip); this.chips.push({ tr, v, ax, chip, sm, side: 'L' });
    });
    if (App.store && !traces.length){ const m = el('span', 'cn', this.spec.traces.length ? 'none of these channels are in the stream' : 'drag channels here'); m.style.cssText = 'color:var(--text-dim);font-size:12px;margin-left:6px'; this.head.appendChild(m); }
    this.needs = true;
  }
  isFrozen(){ return this.spec.yL.mode !== 'auto' || this.spec.yR.mode !== 'auto'; }
  toggleFreeze(){
    const s = this.spec, r = this.lastRanges;
    if (this.isFrozen()){ s.yL = { mode: 'auto' }; s.yR = { mode: 'auto' }; }
    else if (r){ s.yL = { mode: 'fixed', min: r.L[0], max: r.L[1] }; s.yR = r.R ? { mode: 'fixed', min: r.R[0], max: r.R[1] } : { mode: 'auto' }; }
    viewChanged(); this.buildHead();
  }
  addChannel(name){
    if (this.spec.traces.some(t => t.name === name)) return;
    if (this.spec.traces.length >= 10){ toast('A plot holds up to 10 traces — add another plot.'); return; }
    this.spec.traces.push({ name, color: this.freeColor(), axis: 'auto' }); viewChanged(); this.buildHead(); refreshChannelList(true);
  }
  toggleTrace(tr, show){
    tr.hidden = show === undefined ? !tr.hidden : !show; if (!tr.hidden) delete tr.hidden;
    const ch = this.chips && this.chips.find(c => c.tr === tr); if (ch) ch.chip.classList.toggle('off', !!tr.hidden);
    viewChanged(); this.needs = true; App.dirty = true;
  }
  // Right-click menu for one trace: show / hide, limits, smoothing, colour, axis.
  traceMenu(tr, x, y, yVal){
    const at = { getBoundingClientRect: () => ({ left: x, right: x, top: y, bottom: y }) };
    const p = openPop(at), c = chanOf(tr.name), U = c ? unitFor(c) : { u: '', f: v => v, inv: v => v, d: 2 }, dec = U.d ?? 2;
    const h = el('h4', null, tr.name); h.style.color = tr.color; p.appendChild(h);
    // min / average / max of the raw channel over the time window on screen
    { const st = App.store, [t0, t1] = viewRange();
      if (st && st.n && c){ const i0 = Math.max(0, st.lowerBound(t0)), i1 = Math.min(st.n - 1, st.lowerBound(t1));
        let lo = Infinity, hi = -Infinity, sum = 0, n = 0;
        for (let i = i0, q = st.phys(i0); i <= i1; i++, q = q + 1 === st.cap ? 0 : q + 1){ const v = c.buf[q]; if (v !== v) continue; if (v < lo) lo = v; if (v > hi) hi = v; sum += v; n++; }
        if (n){ let a = U.f(lo), b = U.f(hi); if (a > b){ const z = a; a = b; b = z; }
          const fm = v => fmtNum(v, Math.max(0, dec), c.kind), u = U.u ? ' ' + U.u : '';
          const s = el('div', 'hint', `On screen: min ${fm(a)} · avg ${fm(U.f(sum / n))} · max ${fm(b)}${u}`); s.style.margin = '0 0 4px'; p.appendChild(s); } } }
    const mi = (t, fn) => { const b = el('button', 'mi', t); b.onclick = () => { closePops(); fn(); }; p.appendChild(b); return b; };
    mi(tr.hidden ? '👁 Show trace' : '⦸ Hide trace', () => this.toggleTrace(tr));
    p.appendChild(el('hr'));
    // limits (stored in ECU units, shown in display units)
    const lim = (key, label) => { const l = el('label', null, label + (U.u ? ` (${U.u})` : '')), i = el('input'); i.type = 'number'; i.step = 'any'; i.placeholder = 'none';
      if (isFinite(tr[key])) i.value = +U.f(tr[key]).toFixed(Math.max(0, dec)); i.onchange = () => { if (i.value === '') delete tr[key]; else tr[key] = U.inv(+i.value); viewChanged(); this.needs = true; this.refresh(); };
      l.appendChild(i); p.appendChild(l); return i; };
    const hiIn = lim('limHi', 'Upper limit'), loIn = lim('limLo', 'Lower limit');
    if (yVal !== null && isFinite(yVal)){
      const row = el('div', 'row'), txt = fmtNum(yVal, Math.max(0, dec)) + (U.u ? ' ' + U.u : '');
      const a = el('button', null, `Upper = ${txt}`), b = el('button', null, `Lower = ${txt}`);
      a.onclick = () => { tr.limHi = U.inv(yVal); hiIn.value = fmtNum(yVal, Math.max(0, dec)); viewChanged(); this.needs = true; this.refresh(); };
      b.onclick = () => { tr.limLo = U.inv(yVal); loIn.value = fmtNum(yVal, Math.max(0, dec)); viewChanged(); this.needs = true; this.refresh(); };
      row.append(a, b); p.appendChild(row);
    }
    { const l = el('label', null, 'Warning banner when outside limits'), cb = el('input'); cb.type = 'checkbox'; cb.checked = !!tr.limWarn; cb.onchange = () => { if (cb.checked) tr.limWarn = true; else delete tr.limWarn; viewChanged(); }; l.appendChild(cb); p.appendChild(l); }
    { const b = el('button', 'mi dim', 'Clear limits'); b.onclick = () => { delete tr.limHi; delete tr.limLo; delete tr.limWarn; hiIn.value = ''; loIn.value = ''; viewChanged(); this.needs = true; this.refresh(); }; p.appendChild(b); }
    p.appendChild(el('hr'));
    // smoothing
    const vs = App.cur.smooth, cur = tr.smooth ? tr.smooth.mode : 'view';
    const sl = el('label', null, 'Smoothing'), seg = el('div', 'seg'), amt = el('input'); amt.type = 'number'; amt.step = 'any'; amt.min = 0; amt.style.width = '64px';
    const amtL = el('label'), unitS = el('span', 'hint'); unitS.style.margin = '0';
    const syncAmt = () => { const m = tr.smooth ? tr.smooth.mode : 'view'; amtL.classList.toggle('hidden', m === 'view' || m === 'off');
      if (tr.smooth && tr.smooth.mode !== 'off'){ amt.value = tr.smooth.n; unitS.textContent = tr.smooth.mode === 'ema' ? 'time constant (s)' : 'samples (≈ ×0.1 s)'; } };
    const set = m => { if (m === 'view') delete tr.smooth; else if (m === 'off') tr.smooth = { mode: 'off' }; else tr.smooth = { mode: m, n: tr.smooth && tr.smooth.mode === m ? tr.smooth.n : (m === 'ema' ? 0.5 : 5) };
      for (const b of seg.children) b.classList.toggle('sel', b.dataset.m === m); syncAmt(); viewChanged(); this.needs = true; this.buildHead(); };
    for (const [m, t] of [['view', 'View' + (vs && vs.on !== false && vs.mode !== 'off' ? ' (' + (vs.mode === 'ema' ? 'EMA ' + vs.n + 's' : 'avg ' + vs.n) + ')' : '')], ['off', 'Off'], ['avg', 'Window avg'], ['ema', 'Exponential']]){
      const b = el('button', m === cur ? 'sel' : '', t); b.dataset.m = m; b.onclick = () => set(m); seg.appendChild(b); }
    sl.appendChild(seg); p.appendChild(sl);
    amt.onchange = () => { if (tr.smooth && tr.smooth.mode !== 'off'){ tr.smooth.n = Math.max(tr.smooth.mode === 'ema' ? 0.02 : 2, +amt.value || 0); viewChanged(); this.needs = true; } };
    amtL.append(unitS, amt); p.appendChild(amtL); syncAmt();
    if (!smoothSpec({ mode: 'avg', n: 5 }, c || {})) p.appendChild(el('div', 'hint', 'State / counter channels are never smoothed.'));
    p.appendChild(el('hr'));
    { const l = el('label', null, 'One Y axis per trace in this plot'), cb = el('input'); cb.type = 'checkbox'; cb.checked = !!this.spec.multiAxis;
      cb.onchange = () => { this.spec.multiAxis = cb.checked; viewChanged(); this.needs = true; App.dirty = true; }; l.appendChild(cb); p.appendChild(l); }
    if (Settings.editMode && c && smoothSpec({ mode: 'avg', n: 5 }, c)) mi('ƒ Make a smoothed maths channel…', () => mathSmoothedCopy(tr, this));
    mi('Colour…', () => { const ch = this.chips.find(q => q.tr === tr); colorPop(ch ? ch.chip : at, tr.color, col => { tr.color = col; viewChanged(); this.buildHead(); this.needs = true; }); });
    mi('Axis: ' + (tr.axis === 'L' ? 'pinned left → pin right' : tr.axis === 'R' ? 'pinned right → auto' : 'auto → pin left'), () => { tr.axis = tr.axis === 'L' ? 'R' : tr.axis === 'R' ? 'auto' : 'L'; viewChanged(); this.needs = true; });
    mi('Remove from plot', () => { this.spec.traces.splice(this.spec.traces.indexOf(tr), 1); viewChanged(); this.buildHead(); this.needs = true; refreshChannelList(true); });
    placePop(p, at);
  }
  // Trace nearest to a point on the plot (by vertical distance at the cursor time); falls back to the first visible one.
  traceAt(px, py){
    const g = this.geom, st = App.store; if (!g || !this.series || !this.series.length) return null;
    const t = g.t0 + (px - g.L) / g.sx; let best = null, bd = Infinity;
    for (const S of this.series){ const Y = S.Y; if (!Y) continue; const v = S.U.f(st ? st.valueAt(S.d, t) : NaN); if (!isFinite(v)) continue;
      const d = Math.abs(Y(v) - py); if (d < bd){ bd = d; best = S; } }
    return best || this.series[0];
  }
  menu(anchor){
    const p = openPop(anchor), s = this.spec; p.appendChild(el('h4', null, s.title || 'Plot'));
    const chk = (label, key) => { const l = el('label', null, label), c = el('input'); c.type = 'checkbox'; c.checked = !!s[key]; c.onchange = () => { s[key] = c.checked; viewChanged(); this.needs = true; }; l.appendChild(c); p.appendChild(l); };
    chk('Show data points', 'dots'); chk('Colour-scale bands', 'bands'); chk('One Y axis per trace (own scale and colour)', 'multiAxis');
    for (const side of ['L', 'R']){
      const y = s['y' + side], l = el('label', null, (side === 'L' ? 'Left' : 'Right') + ' Y min / max'), a = el('input'), b = el('input');
      a.type = b.type = 'number'; a.step = b.step = 'any'; a.placeholder = b.placeholder = 'auto'; a.style.width = b.style.width = '70px';
      if (y.mode !== 'auto'){ a.value = +(+y.min).toPrecision(6); b.value = +(+y.max).toPrecision(6); }
      const set = () => { if (a.value === '' || b.value === '') s['y' + side] = { mode: 'auto' }; else s['y' + side] = { mode: 'fixed', min: +a.value, max: +b.value }; viewChanged(); this.buildHead(); };
      a.onchange = b.onchange = set; const w = el('span'); w.style.display = 'flex'; w.style.gap = '4px'; w.append(a, b); l.appendChild(w); p.appendChild(l);
    }
    const add = el('button', 'mi', '＋ Add channel…'); add.onclick = async () => { closePops(); const n = await askChannel('Add channel to ' + (s.title || 'plot')); if (n) this.addChannel(n); }; p.appendChild(add);
    p.appendChild(el('hr')); this.menuCommon(p); placePop(p, anchor);
  }
  wirePlot(){
    const cv = this.cv; let drag = null;
    cv.addEventListener('pointermove', e => {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left; App.pointer = { x: e.clientX, y: e.clientY }; App.hoverPanel = this;
      const g = this.geom; if (g){ App.cursorT = g.t0 + (x - g.L) / g.sx; }
      if (drag){
        const dx = e.clientX - drag.x;
        if (drag.box){ drag.cur = App.cursorT; }
        else if (Math.abs(dx) > 3 || drag.moved){ drag.moved = true; if (App.view.live){ App.view.live = false; syncLiveButton(); } App.view.end = clampEnd(drag.end - dx / drag.sx); }
      }
      App.dirty = true;
    });
    cv.addEventListener('pointerleave', () => { if (!drag){ App.cursorT = null; App.hoverPanel = null; $('tip').classList.add('hidden'); App.dirty = true; } });
    cv.addEventListener('pointerdown', e => {
      if (e.button !== 0 || !this.geom) return; cv.setPointerCapture(e.pointerId);
      const [t0, t1] = viewRange(); drag = { x: e.clientX, end: t1, sx: this.geom.sx, moved: false, box: e.shiftKey, start: App.cursorT, cur: App.cursorT };
      App.box = drag.box ? drag : null;
    });
    cv.addEventListener('pointerup', () => {
      if (drag && drag.box && drag.start !== null && drag.cur !== null && Math.abs(drag.cur - drag.start) > 0.05){
        const a = Math.min(drag.start, drag.cur), b = Math.max(drag.start, drag.cur);
        App.view.live = false; App.view.span = b - a; App.view.end = b; syncLiveButton(); syncSpanSeg();
      }
      drag = null; App.box = null; App.dirty = true;
    });
    cv.addEventListener('contextmenu', e => {
      e.preventDefault(); const g = this.geom; if (!g) return;
      const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, S = this.traceAt(px, py); if (!S) return;
      const R = S.R || g.RL, yv = R[1] - (py - g.top) * (R[1] - R[0]) / g.ph;
      this.traceMenu(S.tr, e.clientX, e.clientY, py >= g.top && py <= g.top + g.ph ? yv : null);
    });
    cv.addEventListener('dblclick', () => { App.view.live = true; if (App.view.span !== 'all' && App.view.span < 2) App.view.span = Settings.span || 30; syncLiveButton(); syncSpanSeg(); App.dirty = true; });
  }
  // Group traces onto two axes: same unit shares an axis; extra units join the axis with the closest magnitude.
  assignAxes(series){
    const mag = r => Math.log10(Math.max(Math.abs(r[0]), Math.abs(r[1]), 1e-6));
    const groups = [];
    for (const S of series){ const key = S.U.u || ('~' + S.c.kind); let g = groups.find(x => x.key === key); if (!g){ g = { key, list: [], r: [Infinity, -Infinity] }; groups.push(g); } g.list.push(S); g.r[0] = Math.min(g.r[0], S.lo); g.r[1] = Math.max(g.r[1], S.hi); }
    let L = null, R = null;
    for (const g of groups){
      const forced = g.list.every(S => S.tr.axis === 'L') ? 'L' : g.list.every(S => S.tr.axis === 'R') ? 'R' : null;
      let side = forced;
      if (!side){ if (!L) side = 'L'; else if (!R) side = 'R'; else { const m = mag(g.r); side = Math.abs(m - mag(L.r)) <= Math.abs(m - mag(R.r)) ? 'L' : 'R'; } }
      const A = side === 'L' ? (L || (L = { r: [Infinity, -Infinity], list: [] })) : (R || (R = { r: [Infinity, -Infinity], list: [] }));
      for (const S of g.list){ const sd = S.tr.axis === 'L' || S.tr.axis === 'R' ? S.tr.axis : side; S.side = sd; }
      A.r[0] = Math.min(A.r[0], g.r[0]); A.r[1] = Math.max(A.r[1], g.r[1]);
    }
    for (const S of series){ if (S.side === 'R' && !R) R = { r: [S.lo, S.hi] }; }
    return series;
  }
  // Cheap when nothing changed: the plot itself is redrawn only when the data, time window, size or settings
  // change; moving the cursor only repaints the thin overlay canvas (crosshair, dots, zoom box).
  draw(){
    const st = App.store, [t0, t1] = viewRange(), dpr = devicePixelRatio || 1;
    const data = !st ? 0 : (App.view.live || t1 >= st.tMax() || t0 <= st.tMin()) ? st.version : 'held';
    const key = `${data}|${t0}|${t1}|${this.cv.clientWidth}|${this.cv.clientHeight}|${dpr}|${App.styleRev || 0}`;
    if (this.needs || key !== this.baseKey){ this.needs = false; this.baseKey = key; this.drawBase(st, t0, t1); this.stamp++; }
    this.drawOverlay(st);
  }
  drawBase(st, t0, t1){
    const [ctx, W, H] = sizeCanvas(this.cv); ctx.clearRect(0, 0, W, H); this.geom = null;
    const s = this.spec, series = [];
    let i0 = 0, i1 = -1;
    if (st && st.n){ i0 = Math.max(0, st.lowerBound(t0) - 1); i1 = Math.min(st.n - 1, st.lowerBound(t1)); }
    for (const tr of s.traces){
      if (tr.hidden) continue;
      const c = chanOf(tr.name); if (!c) continue; const U = unitFor(c);
      const d = st ? smoothedChan(st, c, traceSmooth(tr)) : c;   // what is drawn: the smoothed shadow channel, or the channel itself
      const kr = kindRange(c);   // speed 0–150 mph, AFR 10–20: fixed, whatever the data does
      let lo = Infinity, hi = -Infinity;
      if (kr){ lo = kr[0]; hi = kr[1]; }
      else if (i1 >= i0){ const r = rangeMinMax(st, d, i0, i1); if (r[0] <= r[1]){ lo = U.f(r[0]); hi = U.f(r[1]); if (lo > hi){ const q = lo; lo = hi; hi = q; } } }
      // keep limit lines on screen
      if (!kr) for (const k of ['limHi', 'limLo']) if (isFinite(tr[k])){ const v = U.f(tr[k]); if (v < lo) lo = v; if (v > hi) hi = v; }
      series.push({ tr, c, d, U, lo, hi, side: 'L', fixed: !!kr });
    }
    // "One axis per trace": every trace gets its own auto-scaled Y axis in its own colour, alternating left / right
    const multi = !!s.multiAxis && series.length > 1;
    if (multi){ let k = 0; for (const S of series) S.side = S.tr.axis === 'L' || S.tr.axis === 'R' ? S.tr.axis : (k++ % 2 ? 'R' : 'L'); }
    else this.assignAxes(series);
    this.series = series;
    const onL = series.filter(S => S.side === 'L'), onR = series.filter(S => S.side === 'R'), hasR = onR.length > 0, AXW = 42;
    const Lg = multi ? Math.max(48, AXW * onL.length + 6) : 48, Rg = hasR ? (multi ? AXW * onR.length + 6 : 48) : 10, top = 18, bot = 16, pw = W - Lg - Rg, ph = H - top - bot;
    if (pw < 20 || ph < 20) return;
    const sx = pw / (t1 - t0);
    const padR = (lo, hi, fixed) => {
      if (!isFinite(lo)){ lo = 0; hi = 1; }
      if (hi - lo < 1e-9){ const m = Math.abs(hi) * 0.05 || 0.5; return [lo - m, hi + m]; }
      if (fixed) return [lo, hi];
      const pad = (hi - lo) * 0.08; return [lo - pad, hi + pad];
    };
    const range = side => {
      const y = s['y' + side]; if (y.mode !== 'auto' && isFinite(y.min) && isFinite(y.max) && y.max > y.min) return [y.min, y.max];
      let lo = Infinity, hi = -Infinity, fixed = true; for (const S of series) if (S.side === side){ lo = Math.min(lo, S.lo); hi = Math.max(hi, S.hi); fixed = fixed && S.fixed; }
      return padR(lo, hi, fixed);
    };
    const mkY = r => v => top + (r[1] - v) * ph / (r[1] - r[0]);
    let RL, RR;
    if (multi){ for (const S of series){ S.R = padR(S.lo, S.hi, S.fixed); S.Y = mkY(S.R); } RL = onL.length ? onL[0].R : [0, 1]; RR = hasR ? onR[0].R : null; }
    else { RL = range('L'); RR = hasR ? range('R') : null; }
    const YL = mkY(RL), YR = RR ? mkY(RR) : null;
    if (!multi) for (const S of series){ S.R = S.side === 'L' ? RL : RR; S.Y = S.side === 'L' ? YL : YR; }
    this.lastRanges = { L: RL, R: RR };
    this.geom = { L: Lg, sx, t0, t1, top, ph, YL, YR, RL, RR, multi };
    ctx.font = font(11); ctx.textBaseline = 'middle';
    // colour-scale bands behind the data (only when one trace has the axis to itself)
    if (s.bands && !multi) for (const side of hasR ? ['L', 'R'] : ['L']){
      const onAxis = series.filter(q => q.side === side); if (onAxis.length !== 1 || !Settings.scales[onAxis[0].c.name]) continue; const S = onAxis[0];
      const Y = S.Y; let prev = -Infinity;
      for (const seg of Settings.scales[S.c.name]){
        const col = STATUS_COLORS[seg.c];
        if (col && seg.c !== 'good'){ const a = Y(S.U.f(Math.min(seg.max, 1e12))), b = Y(S.U.f(Math.max(prev, -1e12)));
          const y0 = Math.max(top, Math.min(a, b)), y1 = Math.min(top + ph, Math.max(a, b));
          if (y1 > y0){ ctx.fillStyle = col + '1c'; ctx.fillRect(Lg, y0, pw, y1 - y0); } }
        prev = seg.max;
      }
    }
    // grid + y labels
    const axColor = side => { const on = series.filter(S => S.side === side); return on.length ? on[0].tr.color : '#9c9c9c'; };
    const ticks = (r, Y, x, align, col, grid) => {
      const step = niceStep(r[1] - r[0], Math.max(2, Math.floor(ph / 30))), dec = Math.max(0, Math.min(4, -Math.floor(Math.log10(step) + 1e-9)));
      ctx.textAlign = align;
      if (grid){ ctx.strokeStyle = '#23262b'; ctx.lineWidth = 1; ctx.beginPath();
        for (let v = Math.ceil(r[0] / step) * step; v <= r[1] + 1e-9; v += step){ const y = Math.round(Y(v)) + 0.5; if (y < top - 1 || y > top + ph + 1) continue; ctx.moveTo(Lg, y); ctx.lineTo(W - Rg, y); }
        ctx.stroke(); }
      ctx.fillStyle = col;
      for (let v = Math.ceil(r[0] / step) * step; v <= r[1] + 1e-9; v += step){ const y = Math.round(Y(v)) + 0.5; if (y < top - 1 || y > top + ph + 1) continue; ctx.fillText(v.toFixed(dec), x, y); }
    };
    if (multi){
      // one tick column per trace; the first left axis owns the grid lines
      onL.forEach((S, j) => { const x = Lg - 5 - AXW * j; ticks(S.R, S.Y, x, 'right', S.tr.color, j === 0);
        ctx.strokeStyle = S.tr.color; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x + 3.5, top); ctx.lineTo(x + 3.5, top + ph); ctx.stroke(); ctx.globalAlpha = 1; });
      onR.forEach((S, j) => { const x = W - Rg + 5 + AXW * j; ticks(S.R, S.Y, x, 'left', S.tr.color, !onL.length && j === 0);
        ctx.strokeStyle = S.tr.color; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x - 3.5, top); ctx.lineTo(x - 3.5, top + ph); ctx.stroke(); ctx.globalAlpha = 1; });
      ctx.font = font(10.5); ctx.textBaseline = 'middle';
      onL.forEach((S, j) => { ctx.fillStyle = S.tr.color; ctx.textAlign = 'right'; ctx.fillText(S.U.u || (S.c.kind === 'gear' ? 'gear' : 'state'), Lg - 5 - AXW * j, 9); });
      onR.forEach((S, j) => { ctx.fillStyle = S.tr.color; ctx.textAlign = 'left'; ctx.fillText(S.U.u || (S.c.kind === 'gear' ? 'gear' : 'state'), W - Rg + 5 + AXW * j, 9); });
      ctx.font = font(11);
    } else {
      ticks(RL, YL, Lg - 5, 'right', axColor('L'), true); if (RR) ticks(RR, YR, W - Rg + 5, 'left', axColor('R'), false);
      // unit titles above each axis, in the colour of that axis' trace
      const unitTitle = side => { const on = series.filter(S => S.side === side); const u = [...new Set(on.map(S => S.U.u).filter(Boolean))].join(' · ');
        const lbl = (side === 'L' ? '◀ ' : '') + (u || (on.length === 1 ? 'state' : '')) + (side === 'R' ? ' ▶' : '');
        ctx.font = font(11); ctx.textBaseline = 'middle'; ctx.fillStyle = axColor(side); ctx.textAlign = side === 'L' ? 'left' : 'right';
        ctx.fillText(lbl, side === 'L' ? 4 : W - 4, 9); };
      if (series.some(S => S.side === 'L')) unitTitle('L'); if (RR) unitTitle('R');
    }
    const nHidden = s.traces.filter(t => t.hidden && (!App.store || chanOf(t.name))).length;
    if (nHidden){ ctx.font = font(10.5); ctx.textAlign = 'center'; ctx.fillStyle = '#6b6f76'; ctx.fillText(`${nHidden} hidden`, Lg + pw / 2, 9); ctx.font = font(11); }
    ctx.textBaseline = 'middle';
    // time grid + labels
    const tstep = niceTimeStep(t1 - t0, pw / 80), base = st && st.t0 !== null ? st.t0 : 0;
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.strokeStyle = '#1f2226'; ctx.beginPath();
    for (let t = Math.ceil((t0 - base) / tstep) * tstep + base; t <= t1 + 1e-9; t += tstep){ const x = Math.round(Lg + (t - t0) * sx) + 0.5; ctx.moveTo(x, top); ctx.lineTo(x, top + ph); }
    ctx.stroke(); ctx.fillStyle = '#6b6f76';
    for (let t = Math.ceil((t0 - base) / tstep) * tstep + base; t <= t1 + 1e-9; t += tstep){ const x = Math.round(Lg + (t - t0) * sx) + 0.5; ctx.fillText(fmtTime(t - base, tstep), x, H - 3); }
    ctx.strokeStyle = '#3a3e45'; ctx.beginPath(); ctx.moveTo(Lg, top + ph + 0.5); ctx.lineTo(W - Rg, top + ph + 0.5); ctx.stroke();
    // markers (M key): dotted amber lines with their number
    if (App.markers && App.markers.length){
      ctx.save(); ctx.strokeStyle = '#ffb020'; ctx.fillStyle = '#ffb020'; ctx.setLineDash([2, 3]); ctx.lineWidth = 1; ctx.font = font(10.5); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      App.markers.forEach((mt, k) => { if (mt < t0 || mt > t1) return; const x = Math.round(Lg + (mt - t0) * sx) + 0.5;
        ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top + ph); ctx.stroke(); ctx.fillText('M' + (k + 1), x + 3, top + 1); });
      ctx.restore();
    }
    // limit lines (dashed, trace colour) — drawn even without data
    ctx.save(); ctx.setLineDash([6, 4]); ctx.lineWidth = 1.2; ctx.font = font(10.5); ctx.textBaseline = 'bottom'; ctx.textAlign = 'right';
    for (const S of series){ const Y = S.Y;
      for (const k of ['limHi', 'limLo']){ if (!isFinite(S.tr[k])) continue; const v = S.U.f(S.tr[k]), y = Math.round(Y(v)) + 0.5; if (y < top - 1 || y > top + ph + 1) continue;
        ctx.strokeStyle = S.tr.color; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.moveTo(Lg, y); ctx.lineTo(W - Rg, y); ctx.stroke(); ctx.globalAlpha = 1;
        ctx.fillStyle = S.tr.color; ctx.fillText((k === 'limHi' ? '▲ ' : '▼ ') + fmtNum(v, S.U.d ?? 2, S.c.kind) + (S.U.u ? ' ' + S.U.u : ''), W - Rg - 3, k === 'limHi' ? y - 1 : y + 12); } }
    ctx.restore();
    if (!st || !st.n || i1 < i0) return;
    // traces: each one is built once as a Path2D and filled / stroked; beyond-limit parts are re-painted red through a clip
    ctx.save(); ctx.beginPath(); ctx.rect(Lg, top - 2, pw, ph + 4); ctx.clip();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const count = i1 - i0 + 1, dense = count > pw * 1.5, ncol = Math.ceil(pw);
    const showDots = s.dots && count < pw / 2, rawUnder = Settings.smoothRaw !== false;
    const build = (S, ch) => {
      const Y = S.Y, f = S.U.f, b = ch.buf, step = ch.step, path = new Path2D();
      if (dense){
        // one sliver per pixel column spanning that column's min..max, joined to its neighbour
        const [mn, mx] = columnMinMax(st, ch, i0, i1, t0, sx, ncol);
        let pl = NaN, phi = NaN, gap = 0;
        for (let x = 0; x < ncol; x++){
          const a = mn[x], z = mx[x];
          if (!(a <= z)){ if (++gap > 3) pl = phi = NaN; continue; }
          gap = 0; let lo = f(a), hi = f(z); if (lo > hi){ const q = lo; lo = hi; hi = q; }
          const l0 = lo, h0 = hi;
          if (pl === pl){ if (lo > phi) lo = phi; else if (hi < pl) hi = pl; }
          const ya = Y(hi), yb = Y(lo); path.rect(Lg + x, ya - 0.8, 1.5, yb - ya + 1.6);
          pl = l0; phi = h0;
        }
        return { path, fill: true };
      }
      let started = false, py = 0;
      for (let i = i0; i <= i1; i++){ const p = st.phys(i), x = Lg + (st.t[p] - t0) * sx, v = f(b[p]); if (v !== v){ started = false; continue; }
        const y = Y(v); if (!started){ path.moveTo(x, y); started = true; } else { if (step) path.lineTo(x, py); path.lineTo(x, y); } py = y; }
      return { path, fill: false };
    };
    const paint = (P, color, width) => { if (P.fill){ ctx.fillStyle = color; ctx.fill(P.path); } else { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(P.path); } };
    for (const S of series){
      const smoothed = S.d !== S.c;
      if (smoothed && rawUnder){ ctx.globalAlpha = 0.22; paint(build(S, S.c), S.tr.color, 1); ctx.globalAlpha = 1; }
      const P = build(S, S.d); paint(P, S.tr.color, smoothed ? 2 : 1.6);
      // beyond the limits: same trace, re-painted in red inside a clip above / below the limit line
      const Y = S.Y;
      for (const k of ['limHi', 'limLo']){ if (!isFinite(S.tr[k])) continue; const yl = Y(S.U.f(S.tr[k]));
        ctx.save(); ctx.beginPath(); if (k === 'limHi') ctx.rect(Lg, top - 2, pw, Math.max(0, yl - top + 2)); else ctx.rect(Lg, yl, pw, Math.max(0, top + ph + 2 - yl)); ctx.clip();
        paint(P, '#ff3b3b', smoothed ? 2.4 : 2); ctx.restore(); }
      if (showDots){ ctx.fillStyle = S.tr.color; ctx.beginPath(); const Yd = Y, f = S.U.f, b = S.d.buf;
        for (let i = i0; i <= i1; i++){ const p = st.phys(i), v = f(b[p]); if (v !== v) continue; const x = Lg + (st.t[p] - t0) * sx, y = Yd(v); ctx.rect(x - 1.3, y - 1.3, 2.6, 2.6); }
        ctx.fill(); }
    }
    ctx.restore();
  }
  drawOverlay(st){
    const bx = App.box && App.box.start !== null && App.box.cur !== null ? App.box.start + ':' + App.box.cur : '';
    const key = `${this.stamp}|${App.cursorT}|${bx}`; if (key === this.ovKey) return; this.ovKey = key;
    const [ctx, W, H] = sizeCanvas(this.ov); ctx.clearRect(0, 0, W, H);
    const g = this.geom; if (!g || !st || !st.n) return;
    if (bx){ const a = g.L + (App.box.start - g.t0) * g.sx, b = g.L + (App.box.cur - g.t0) * g.sx; ctx.fillStyle = 'rgba(51,140,237,.15)'; ctx.fillRect(Math.min(a, b), g.top, Math.abs(b - a), g.ph); }
    const tc = App.cursorT;
    if (tc === null || tc < g.t0 || tc > g.t1) return;
    const cx = g.L + (tc - g.t0) * g.sx;
    ctx.strokeStyle = '#8a8f98'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(Math.round(cx) + 0.5, g.top); ctx.lineTo(Math.round(cx) + 0.5, g.top + g.ph); ctx.stroke(); ctx.setLineDash([]);
    for (const S of this.series || []){ const v = S.U.f(st.valueAt(S.d, tc)); if (!isFinite(v)) continue; const Y = S.Y; if (!Y) continue; const y = Y(v); if (y < g.top - 2 || y > g.top + g.ph + 2) continue;
      ctx.beginPath(); ctx.arc(cx, y, 4, 0, Math.PI * 2); ctx.fillStyle = S.tr.color; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#17181b'; ctx.stroke(); }
  }
  refresh(){
    const st = App.store; if (!this.chips) return;
    const tc = cursorIn();
    for (const ch of this.chips){
      const c0 = chanOf(ch.tr.name), c = c0 && st ? smoothedChan(st, c0, traceSmooth(ch.tr)) : c0;
      const raw = c ? (tc !== null ? st.valueAt(c, tc) : c.last) : NaN;
      const txt = c ? fmtVal(c, raw) : '—'; if (ch.v.textContent !== txt) ch.v.textContent = txt;
      const over = isFinite(raw) && ((isFinite(ch.tr.limHi) && raw > ch.tr.limHi) || (isFinite(ch.tr.limLo) && raw < ch.tr.limLo));
      if (ch.over !== over){ ch.over = over; ch.chip.classList.toggle('over', over); }
      const smTxt = c && c !== c0 ? (c.spec.mode === 'ema' ? '~' + c.spec.n + 's' : '~' + c.spec.n) : '';
      if (ch.sm.textContent !== smTxt) ch.sm.textContent = smTxt;
      const S = this.series && this.series.find(q => q.tr === ch.tr), side = S ? S.side : ch.side;
      const ax = ch.tr.axis === 'L' || ch.tr.axis === 'R' ? 'pinned ' + side : 'auto';
      if (ch.ax.textContent !== ax) ch.ax.textContent = ax;
      if (ch.side !== side){ ch.side = side; if (side === 'R') this.rbox.insertBefore(ch.chip, this.rlbl); else this.lbox.appendChild(ch.chip); }
    }
    this.rbox.classList.toggle('hidden', !this.chips.some(c => c.side === 'R'));
    if (App.hoverPanel === this && App.cursorT !== null && this.series && this.series.length){ const tc = App.cursorT;
      const tip = $('tip'), key = tc + '|' + st.version + '|' + this.stamp;
      if (tip._key !== key){ tip._key = key; tip.textContent = ''; tip.appendChild(el('div', 't', fmtTime(tc - (st.t0 ?? 0), 0.1)));
        for (const S of this.series){ const r = el('div', 'r'), i = el('i'), sm = S.d !== S.c, b = el('b', null, fmtVal(S.c, st.valueAt(S.d, tc)) + (sm ? ' ~' : '')), sp = el('span', null, (S.side === 'R' ? '▶ ' : '◀ ') + S.c.name + (sm ? ` (raw ${fmtVal(S.c, st.valueAt(S.c, tc), false)})` : ''));
          i.style.background = S.tr.color; b.style.color = S.tr.color; sp.style.color = S.tr.color; r.append(i, b, sp); tip.appendChild(r); } }
      tip.classList.remove('hidden'); placeTip(tip);
    }
  }
}
panelTypes.strip = StripPanel;
function placeTip(tip){ const x = App.pointer.x + 16, y = App.pointer.y; tip.style.left = (x + tip.offsetWidth > innerWidth - 6 ? App.pointer.x - tip.offsetWidth - 16 : x) + 'px'; tip.style.top = Math.max(4, Math.min(innerHeight - tip.offsetHeight - 4, y - tip.offsetHeight / 2)) + 'px'; }

/* ── Full-screen one panel (⛶ on each panel, Esc to leave) ──────────────── */
function toggleFullPanel(p, on){
  const cur = App.fullPanel; on = on === undefined ? cur !== p : on;
  if (cur){ cur.el.classList.remove('fullp'); cur.needs = true; App.fullPanel = null; document.body.classList.remove('has-fullp'); }
  if (on && p){ p.el.classList.add('fullp'); p.needs = true; App.fullPanel = p; document.body.classList.add('has-fullp');
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); }
  else if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  for (const q of App.panels) q.needs = true; App.dirty = true;
}
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && App.fullPanel) toggleFullPanel(App.fullPanel, false); });
/* ── Binning shared by 2D maps and 3D surfaces ───────────────────────────── */
class Binner {
  constructor(){ this.key = null; }
  ensure(key, nx, ny){ if (this.key !== key || !this.sum || this.sum.length !== nx * ny){ this.key = key; this.sum = new Float64Array(nx * ny); this.cnt = new Uint32Array(nx * ny); this.min = new Float32Array(nx * ny).fill(Infinity); this.max = new Float32Array(nx * ny).fill(-Infinity); this.ver = -1; this.nx = nx; this.ny = ny; return true; } return false; }
  reset(){ this.sum.fill(0); this.cnt.fill(0); this.min.fill(Infinity); this.max.fill(-Infinity); }
  add(st, cx, cy, cz, xb, yb, i0, i1){
    for (let i = i0; i <= i1; i++){
      const p = st.phys(i), x = cx.buf[p], y = cy.buf[p], z = cz.buf[p];
      if (x !== x || y !== y || z !== z) continue;
      const k = nearestIdx(yb, y) * this.nx + nearestIdx(xb, x);
      this.sum[k] += z; this.cnt[k]++; if (z < this.min[k]) this.min[k] = z; if (z > this.max[k]) this.max[k] = z;
    }
  }
  // Keep the accumulators current: incremental for "all data", full rebuild for a time window.
  update(st, cx, cy, cz, xb, yb, src, key){
    const fresh = this.ensure(key, xb.length, yb.length);
    if (src === 'window'){ const [t0, t1] = viewRange(); this.reset(); const i0 = Math.max(0, st.lowerBound(t0)), i1 = Math.min(st.n - 1, st.lowerBound(t1)); if (i1 >= i0) this.add(st, cx, cy, cz, xb, yb, i0, i1); this.ver = st.version; return; }
    const newN = st.version - this.ver;
    if (fresh || this.ver < 0 || newN > st.n || this.store !== st){ this.reset(); this.add(st, cx, cy, cz, xb, yb, 0, st.n - 1); }
    else if (newN > 0) this.add(st, cx, cy, cz, xb, yb, st.n - newN, st.n - 1);
    this.ver = st.version; this.store = st;
  }
}
function trailPoints(st, tEnd, secs){ const i1 = Math.min(st.n - 1, st.lowerBound(tEnd)), i0 = Math.max(0, st.lowerBound(tEnd - secs)); return [i0, i1]; }
function isDiverging(c){ return c && (c.kind === 'trim' || /Err|Error|Knock Add|Delta/.test(c.name)); }

/* ── 2D map: X × Y binned into a table (cell average of Z) or a point cloud ─ */
class MapPanel extends Panel {
  constructor(spec){
    super(spec); this.acceptsChannel = true;
    spec.x = spec.x || 'RPM'; spec.y = spec.y || 'MAP'; spec.z = spec.z ?? 'Ign. Adv. Final'; spec.mode = spec.mode || 'grid'; spec.src = spec.src || 'all'; if (spec.trail === undefined) spec.trail = 5;
    this.cv = el('canvas'); this.ov = el('canvas', 'ov'); this.body.append(this.cv, this.ov); this.bin = new Binner(); this.lastDraw = 0; this.baseStamp = 0;
    this.buildHead(); this.wireMap();
  }
  addChannel(name){ this.spec.z = name; viewChanged(); this.buildHead(); }
  chanInput(key, label){
    const l = el('label', null, label), i = el('input'); i.setAttribute('list', 'chanNames'); i.value = this.spec[key] || ''; i.placeholder = key === 'z' || key === 'c' ? '(none)' : 'channel';
    i.onchange = () => { const v = i.value.trim(); if (v && App.store && !chanOf(v)){ toast(`"${v}" is not in the stream`, true); i.value = this.spec[key] || ''; return; }
      this.spec[key] = v; if (key === 'x') this.spec.xb = null; if (key === 'y') this.spec.yb = null; viewChanged(); this.needs = true; };
    l.appendChild(i); return l;
  }
  buildHead(){
    const seg = el('div', 'seg');
    for (const [m, t] of this.modes()){ const b = el('button', this.spec.mode === m ? 'sel' : '', t); b.onclick = () => { this.spec.mode = m; viewChanged(); this.buildHead(); }; seg.appendChild(b); }
    this.headCommon([seg]);
    const ctl = el('span', 'pctl'); ctl.append(this.chanInput('x', 'X'), this.chanInput('y', 'Y'), this.chanInput('z', this.zLabel()));
    if (this.extraInputs) this.extraInputs(ctl);
    this.head.appendChild(ctl); this.needs = true;
  }
  modes(){ return [['grid', 'Table'], ['scatter', 'Points']]; }
  zLabel(){ return 'Z'; }
  bins(axis, c){
    const s = this.spec, key = axis + 'b';
    if (s[key] && s[key].length >= 2) return s[key];
    if (!this['auto' + key] || this['auto' + key].c !== c || this['auto' + key].n !== (App.store && App.store.n > 50)){ this['auto' + key] = { c, n: App.store && App.store.n > 50, b: defaultBins(c) }; }
    return this['auto' + key].b;
  }
  menu(anchor){
    const p = openPop(anchor), s = this.spec; p.appendChild(el('h4', null, s.title || 'Map'));
    const srcL = el('label', null, 'Data'), seg = el('div', 'seg');
    for (const [v, t] of [['all', 'All data'], ['window', 'Visible time']]){ const b = el('button', s.src === v ? 'sel' : '', t); b.onclick = () => { s.src = v; viewChanged(); this.needs = true; closePops(); }; seg.appendChild(b); }
    srcL.appendChild(seg); p.appendChild(srcL);
    const tl = el('label', null, 'Live trail (s)'), ti = el('input'); ti.type = 'number'; ti.min = 0; ti.max = 120; ti.value = s.trail; ti.onchange = () => { s.trail = Math.max(0, +ti.value || 0); viewChanged(); }; tl.appendChild(ti); p.appendChild(tl);
    for (const ax of ['x', 'y']){
      const c = chanOf(s[ax]), U = c ? unitFor(c) : { f: v => v, inv: v => v }, b = this.bins(ax, c) || [];
      const l = el('label', null, (ax === 'x' ? 'X' : 'Y') + ' breakpoints'), i = el('input'); i.type = 'text'; i.style.width = '240px';
      i.value = b.map(v => +U.f(v).toPrecision(5)).join(', '); i.title = 'Comma-separated, in display units. Empty = default.';
      i.onchange = () => { const arr = i.value.split(/[ ,;]+/).map(Number).filter(isFinite); s[ax + 'b'] = arr.length >= 2 ? arr.sort((a, b) => a - b).map(v => U.inv(v)) : null; viewChanged(); this.needs = true; };
      l.appendChild(i); p.appendChild(l);
    }
    const reset = el('button', 'mi', 'Clear accumulated data'); reset.onclick = () => { closePops(); this.bin.key = null; this.clearT = App.store ? App.store.tMax() : 0; this.needs = true; }; p.appendChild(reset);
    p.appendChild(el('hr')); this.menuCommon(p); placePop(p, anchor);
  }
  wireMap(){
    this.cv.addEventListener('pointermove', e => { const r = this.cv.getBoundingClientRect(); this.hover = { x: e.clientX - r.left, y: e.clientY - r.top }; App.pointer = { x: e.clientX, y: e.clientY }; });
    this.cv.addEventListener('pointerleave', () => { this.hover = null; $('tip').classList.add('hidden'); });
  }
  // The map / cloud (base canvas) redraws at most 4×/s as data arrives; the live trail, cursor point and hover
  // read-out sit on an overlay canvas that is cheap to repaint every frame.
  draw(){ this.drawBase(); this.drawOv(); }
  drawOv(){
    const [ctx] = sizeCanvas(this.ov); ctx.clearRect(0, 0, this.ov.width, this.ov.height);
    const st = App.store, s = this.spec, cx = chanOf(s.x), cy = chanOf(s.y);
    if (st && cx && cy && this.trailPos) this.drawTrail(ctx, st, cx, cy, this.trailPos);
    this.hoverTip();
  }
  hoverTip(){
    const g = this.gridInfo; if (!g || !this.hover) return;
    const { Lg, Tg, cw, chh, nx, ny, xb, yb, UX, UY, UZ, cx, cy, cz, B } = g;
    const i = Math.floor((this.hover.x - Lg) / cw), j = ny - 1 - Math.floor((this.hover.y - Tg) / chh), tip = $('tip');
    if (i >= 0 && i < nx && j >= 0 && j < ny){ const k = j * nx + i; tip.textContent = '';
      tip.appendChild(el('div', 't', `${cx.name} ${fmtNum(UX.f(xb[i]), UX.d ?? 0)} · ${cy.name} ${fmtNum(UY.f(yb[j]), UY.d ?? 1)}`));
      if (B.cnt[k]){ const r = (a, b) => { const d = el('div', 'r'); d.append(el('i'), el('b', null, a), el('span', null, b)); tip.appendChild(d); };
        r(fmtNum(UZ.f(B.sum[k] / B.cnt[k]), UZ.d ?? 2, cz.kind) + ' ' + UZ.u, 'average ' + cz.name);
        r(fmtNum(UZ.f(B.min[k]), UZ.d ?? 2, cz.kind) + ' … ' + fmtNum(UZ.f(B.max[k]), UZ.d ?? 2, cz.kind), 'min … max'); r(String(B.cnt[k]), 'samples'); }
      else tip.appendChild(el('div', null, 'no samples'));
      tip.classList.remove('hidden'); placeTip(tip); } else tip.classList.add('hidden');
  }
  drawBase(){
    this.baseStamp++; this.trailPos = null; this.gridInfo = null;
    const st = App.store, s = this.spec, [ctx, W, H] = sizeCanvas(this.cv); ctx.clearRect(0, 0, W, H);
    const cx = chanOf(s.x), cy = chanOf(s.y), cz = s.z ? chanOf(s.z) : null;
    ctx.font = font(11);
    if (!st || !cx || !cy){ ctx.fillStyle = '#6b6f76'; ctx.textAlign = 'center'; ctx.fillText(!st ? 'No data yet' : `Choose channels for X and Y${!cx ? ' (' + s.x + ' not in stream)' : !cy ? ' (' + s.y + ' not in stream)' : ''}`, W / 2, H / 2); return; }
    if (s.mode === 'grid' && cz) this.drawGrid(ctx, W, H, st, cx, cy, cz);
    else this.drawScatter(ctx, W, H, st, cx, cy, cz);
  }
  drawGrid(ctx, W, H, st, cx, cy, cz){
    const xb = this.bins('x', cx), yb = this.bins('y', cy); if (!xb || !yb) return;
    this.bin.update(st, cx, cy, cz, xb, yb, this.spec.src, [cx.name, cy.name, cz.name, xb.join(), yb.join(), this.clearT || 0].join('|'));
    const UX = unitFor(cx), UY = unitFor(cy), UZ = unitFor(cz), B = this.bin, nx = xb.length, ny = yb.length;
    const Lg = 44, Bg = 30, Tg = 4, Rg = 4, cw = (W - Lg - Rg) / nx, chh = (H - Tg - Bg) / ny;
    let zmin = Infinity, zmax = -Infinity;
    for (let k = 0; k < nx * ny; k++) if (B.cnt[k]){ const v = UZ.f(B.sum[k] / B.cnt[k]); if (v < zmin) zmin = v; if (v > zmax) zmax = v; }
    const div = isDiverging(cz); if (div){ const m = Math.max(Math.abs(zmin), Math.abs(zmax), 1e-6); zmin = -m; zmax = m; }
    const showTxt = cw >= 26 && chh >= 13;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = font(Math.min(12, Math.max(9, chh * 0.55)));
    for (let j = 0; j < ny; j++){
      const y = Tg + (ny - 1 - j) * chh;
      for (let i = 0; i < nx; i++){
        const k = j * nx + i, x = Lg + i * cw;
        if (!B.cnt[k]){ ctx.fillStyle = '#1b1c20'; ctx.fillRect(x + 0.5, y + 0.5, cw - 1, chh - 1); continue; }
        const v = UZ.f(B.sum[k] / B.cnt[k]), c = cmapRGB((v - zmin) / (zmax - zmin || 1), div);
        ctx.globalAlpha = B.cnt[k] < 3 ? 0.55 : 1; ctx.fillStyle = rgb(c); ctx.fillRect(x + 0.5, y + 0.5, cw - 1, chh - 1); ctx.globalAlpha = 1;
        if (showTxt){ ctx.fillStyle = lum(c) > 0.55 ? '#111' : '#f2f2f2'; ctx.fillText(fmtNum(v, UZ.d ?? 1, cz.kind), x + cw / 2, y + chh / 2 + 0.5); }
      }
    }
    ctx.font = font(10.5); ctx.fillStyle = '#9c9c9c';
    const xEvery = Math.max(1, Math.ceil(34 / cw)), yEvery = Math.max(1, Math.ceil(14 / chh));
    ctx.textAlign = 'center'; for (let i = 0; i < nx; i += xEvery) ctx.fillText(fmtNum(UX.f(xb[i]), UX.d ?? 0), Lg + i * cw + cw / 2, H - Bg + 10);
    ctx.textAlign = 'right'; for (let j = 0; j < ny; j += yEvery) ctx.fillText(fmtNum(UY.f(yb[j]), UY.d ?? 0), Lg - 5, Tg + (ny - 1 - j) * chh + chh / 2);
    ctx.save(); ctx.fillStyle = '#6b6f76'; ctx.textAlign = 'left'; ctx.fillText(`${cy.name}${UY.u ? ' (' + UY.u + ')' : ''} ↑   ${cx.name}${UX.u ? ' (' + UX.u + ')' : ''} →   cell = average ${cz.name}${UZ.u ? ' (' + UZ.u + ')' : ''} · faded = under 3 samples`, 4, H - 3); ctx.restore();
    // live operating point + trail and the hover read-out are drawn on the overlay
    this.trailPos = (xv, yv) => [Lg + (fracIdx(xb, xv) + 0.5) * cw, Tg + (ny - 1 - fracIdx(yb, yv) + 0.5) * chh];
    this.gridInfo = { Lg, Tg, cw, chh, nx, ny, xb, yb, UX, UY, UZ, cx, cy, cz, B };
  }
  drawTrail(ctx, st, cx, cy, pos){
    if (!st.n) return;
    const tEnd = App.cursorT !== null ? App.cursorT : st.tMax(), secs = this.spec.trail;
    const [i0, i1] = trailPoints(st, tEnd, Math.max(0.01, secs));
    if (secs > 0 && i1 > i0){ ctx.lineWidth = 2; ctx.lineJoin = 'round';
      for (let i = i0 + 1; i <= i1; i++){ const p0 = st.phys(i - 1), p1 = st.phys(i), a = pos(cx.buf[p0], cy.buf[p0]), b = pos(cx.buf[p1], cy.buf[p1]);
        ctx.strokeStyle = `rgba(255,255,255,${0.15 + 0.75 * (i - i0) / (i1 - i0)})`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
    const p = st.phys(i1), [x, y] = pos(cx.buf[p], cy.buf[p]);
    if (isFinite(x) && isFinite(y)){ ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#ff3b3b'; ctx.stroke(); }
  }
  drawScatter(ctx, W, H, st, cx, cy, cz){
    const UX = unitFor(cx), UY = unitFor(cy), UZ = cz ? unitFor(cz) : null, s = this.spec;
    let i0 = 0, i1 = st.n - 1; if (s.src === 'window'){ const [t0, t1] = viewRange(); i0 = Math.max(0, st.lowerBound(t0)); i1 = Math.min(st.n - 1, st.lowerBound(t1)); }
    if (this.clearT){ i0 = Math.max(i0, st.lowerBound(this.clearT)); }
    let xl = Infinity, xh = -Infinity, yl = Infinity, yh = -Infinity, zl = Infinity, zh = -Infinity;
    const stride = Math.max(1, Math.floor((i1 - i0 + 1) / 20000));
    for (let i = i0; i <= i1; i += stride){ const p = st.phys(i), x = UX.f(cx.buf[p]), y = UY.f(cy.buf[p]); if (x !== x || y !== y) continue;
      if (x < xl) xl = x; if (x > xh) xh = x; if (y < yl) yl = y; if (y > yh) yh = y; if (cz){ const z = UZ.f(cz.buf[p]); if (z < zl) zl = z; if (z > zh) zh = z; } }
    if (!isFinite(xl)) return;
    if (xh - xl < 1e-9){ xl -= 1; xh += 1; } if (yh - yl < 1e-9){ yl -= 1; yh += 1; }
    const div = cz && isDiverging(cz); if (div){ const m = Math.max(Math.abs(zl), Math.abs(zh), 1e-6); zl = -m; zh = m; }
    const Lg = 46, Bg = 30, Tg = 6, Rg = cz ? 54 : 8, pw = W - Lg - Rg, ph = H - Tg - Bg;
    const X = v => Lg + (UX.f(v) - xl) / (xh - xl) * pw, Y = v => Tg + (yh - UY.f(v)) / (yh - yl) * ph;
    ctx.font = font(10.5); ctx.fillStyle = '#9c9c9c'; ctx.strokeStyle = '#23262b';
    const xs = niceStep(xh - xl, pw / 70), ys = niceStep(yh - yl, ph / 28);
    const dx = Math.max(0, -Math.floor(Math.log10(xs) + 1e-9)), dy = Math.max(0, -Math.floor(Math.log10(ys) + 1e-9));
    ctx.textAlign = 'center'; for (let v = Math.ceil(xl / xs) * xs; v <= xh; v += xs){ const x = Lg + (v - xl) / (xh - xl) * pw; ctx.beginPath(); ctx.moveTo(x, Tg); ctx.lineTo(x, Tg + ph); ctx.stroke(); ctx.fillText(v.toFixed(dx), x, Tg + ph + 12); }
    ctx.textAlign = 'right'; for (let v = Math.ceil(yl / ys) * ys; v <= yh; v += ys){ const y = Tg + (yh - v) / (yh - yl) * ph; ctx.beginPath(); ctx.moveTo(Lg, y); ctx.lineTo(Lg + pw, y); ctx.stroke(); ctx.fillText(v.toFixed(dy), Lg - 4, y + 3); }
    ctx.fillStyle = '#6b6f76'; ctx.textAlign = 'center'; ctx.fillText(`${cx.name}${UX.u ? ' (' + UX.u + ')' : ''}`, Lg + pw / 2, H - 3);
    ctx.save(); ctx.translate(10, Tg + ph / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(`${cy.name}${UY.u ? ' (' + UY.u + ')' : ''}`, 0, 0); ctx.restore();
    { const n = Math.ceil((i1 - i0 + 1) / stride) + 1, xs = new Float32Array(n), ys = new Float32Array(n), fs = cz ? new Float32Array(n) : null; let m = 0;
      for (let i = i0; i <= i1; i += stride){ const p = st.phys(i), xv = cx.buf[p], yv = cy.buf[p]; if (xv !== xv || yv !== yv) continue;
        xs[m] = X(xv); ys[m] = Y(yv); if (fs) fs[m] = (UZ.f(cz.buf[p]) - zl) / (zh - zl || 1); m++; }
      drawBuckets(ctx, xs, ys, fs, m, 2.5, div); }
    if (cz){ // colour bar
      for (let k = 0; k < ph; k++){ ctx.fillStyle = rgb(cmapRGB(1 - k / ph, div)); ctx.fillRect(W - Rg + 8, Tg + k, 10, 1.2); }
      ctx.fillStyle = '#9c9c9c'; ctx.textAlign = 'left'; ctx.fillText(fmtNum(zh, UZ.d), W - Rg + 21, Tg + 8); ctx.fillText(fmtNum(zl, UZ.d), W - Rg + 21, Tg + ph);
      ctx.save(); ctx.translate(W - 4, Tg + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = '#6b6f76'; ctx.fillText(cz.name, 0, 0); ctx.restore(); }
    this.trailPos = (xv, yv) => [X(xv), Y(yv)];
  }
}
panelTypes.map = MapPanel;

/* ── 3D viewer: point cloud or binned surface, drag to rotate ───────────── */
class Plot3DPanel extends MapPanel {
  constructor(spec){
    spec.mode = spec.mode || 'surface'; if (spec.yaw === undefined){ spec.yaw = -0.75; spec.pitch = 0.45; spec.zoom = 1; }
    super(spec); this.acceptsChannel = true;
  }
  modes(){ return [['surface', 'Surface'], ['points', 'Points']]; }
  extraInputs(ctl){ if (this.spec.mode === 'points') ctl.appendChild(this.chanInput('c', 'Colour')); }
  wireMap(){
    let drag = null;
    this.cv.addEventListener('pointerdown', e => { if (e.button !== 0) return; this.cv.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, yaw: this.spec.yaw, pitch: this.spec.pitch }; });
    this.cv.addEventListener('pointermove', e => { if (!drag) return; this.spec.yaw = drag.yaw + (e.clientX - drag.x) * 0.008; this.spec.pitch = Math.max(-1.45, Math.min(1.45, drag.pitch + (e.clientY - drag.y) * 0.008)); this.needs = true; });
    this.cv.addEventListener('pointerup', () => { if (drag){ drag = null; viewChanged(); } });
    this.cv.addEventListener('dblclick', () => { Object.assign(this.spec, { yaw: -0.75, pitch: 0.45, zoom: 1 }); viewChanged(); this.needs = true; });
  }
  zoomBy(f){ this.spec.zoom = Math.max(0.3, Math.min(5, this.spec.zoom / f)); this.needs = true; }
  drawBase(){
    this.baseStamp++; this.P3 = null;
    const st = App.store, s = this.spec, [ctx, W, H] = sizeCanvas(this.cv); ctx.clearRect(0, 0, W, H);
    const cx = chanOf(s.x), cy = chanOf(s.y), cz = chanOf(s.z); ctx.font = font(11);
    if (!st || !cx || !cy || !cz){ ctx.fillStyle = '#6b6f76'; ctx.textAlign = 'center'; ctx.fillText(!st ? 'No data yet' : 'Choose X, Y and Z channels that are in the stream', W / 2, H / 2); return; }
    const UX = unitFor(cx), UY = unitFor(cy), UZ = unitFor(cz), cc = s.mode === 'points' && s.c ? chanOf(s.c) : null, UC = cc ? unitFor(cc) : null;
    let i0 = 0, i1 = st.n - 1; if (s.src === 'window'){ const [t0, t1] = viewRange(); i0 = Math.max(0, st.lowerBound(t0)); i1 = Math.min(st.n - 1, st.lowerBound(t1)); }
    const stride = Math.max(1, Math.floor((i1 - i0 + 1) / 12000));
    const R = [[Infinity, -Infinity], [Infinity, -Infinity], [Infinity, -Infinity], [Infinity, -Infinity]];
    for (let i = i0; i <= i1; i += stride){ const p = st.phys(i), v = [UX.f(cx.buf[p]), UY.f(cy.buf[p]), UZ.f(cz.buf[p]), cc ? UC.f(cc.buf[p]) : 0];
      if (v[0] !== v[0] || v[1] !== v[1] || v[2] !== v[2]) continue; for (let a = 0; a < 4; a++){ if (v[a] < R[a][0]) R[a][0] = v[a]; if (v[a] > R[a][1]) R[a][1] = v[a]; } }
    if (!isFinite(R[0][0])) return;
    for (const r of R) if (r[1] - r[0] < 1e-9){ r[0] -= 1; r[1] += 1; }
    const cyw = Math.cos(s.yaw), syw = Math.sin(s.yaw), cp = Math.cos(s.pitch), sp = Math.sin(s.pitch);
    const raw3 = (nx, ny, nz) => { const x1 = nx * cyw - ny * syw, y1 = nx * syw + ny * cyw; const y2 = y1 * cp - nz * sp, z2 = y1 * sp + nz * cp; const persp = 1 / (1 + y2 * 0.18); return [x1 * persp, -z2 * persp, y2]; };
    let bx0 = Infinity, bx1 = -Infinity, by0 = Infinity, by1 = -Infinity;
    for (const x of [-1.35, 1.35]) for (const y of [-1.35, 1.35]) for (const z of [-1.2, 1.35]){ const q = raw3(x, y, z); bx0 = Math.min(bx0, q[0]); bx1 = Math.max(bx1, q[0]); by0 = Math.min(by0, q[1]); by1 = Math.max(by1, q[1]); }
    const scale = Math.min((W - 20) / (bx1 - bx0), (H - 34) / (by1 - by0)) * s.zoom, ox = W / 2 - (bx0 + bx1) / 2 * scale, oy = (H - 14) / 2 - (by0 + by1) / 2 * scale;
    const proj = (nx, ny, nz) => { const q = raw3(nx, ny, nz); return [ox + q[0] * scale, oy + q[1] * scale, q[2]]; };
    const N = (v, a) => (v - R[a][0]) / (R[a][1] - R[a][0]) * 2 - 1;
    // box + axis labels
    const corners = []; for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) corners.push([x, y, z]);
    ctx.strokeStyle = '#2f3238'; ctx.lineWidth = 1;
    for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++){ const d = corners[a].reduce((n, v, k) => n + (v !== corners[b][k] ? 1 : 0), 0); if (d !== 1) continue;
      const p = proj(...corners[a]), q = proj(...corners[b]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    ctx.fillStyle = '#9c9c9c'; ctx.font = font(10.5); ctx.textAlign = 'center';
    const axisTicks = (a, mk, label, U) => { const st2 = niceStep(R[a][1] - R[a][0], 4);
      const dd = Math.max(0, Math.min(3, -Math.floor(Math.log10(st2) + 1e-9))); for (let v = Math.ceil(R[a][0] / st2) * st2; v <= R[a][1] + 1e-9; v += st2){ const p = proj(...mk(N(v, a))); ctx.fillText(v.toFixed(dd), p[0], p[1]); }
      const p = proj(...mk(1.28)); ctx.fillStyle = '#c9c9c9'; ctx.fillText(label + (U.u ? ' (' + U.u + ')' : ''), p[0], p[1]); ctx.fillStyle = '#9c9c9c'; };
    axisTicks(0, n => [n, -1.12, -1], cx.name, UX); axisTicks(1, n => [-1.12, n, -1], cy.name, UY); axisTicks(2, n => [-1.1, -1.1, n], cz.name, UZ);
    const div = isDiverging(cc || cz);
    if (s.mode === 'surface'){
      const xb = this.bins('x', cx), yb = this.bins('y', cy); if (!xb || !yb) return;
      this.bin.update(st, cx, cy, cz, xb, yb, s.src, [cx.name, cy.name, cz.name, xb.join(), yb.join(), 'S', this.clearT || 0].join('|'));
      const B = this.bin, nx = xb.length, ny = yb.length, avg = k => B.cnt[k] ? UZ.f(B.sum[k] / B.cnt[k]) : NaN;
      let zl = Infinity, zh = -Infinity; for (let k = 0; k < nx * ny; k++){ const v = avg(k); if (v < zl) zl = v; if (v > zh) zh = v; }
      const quads = [];
      for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++){
        const ks = [j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i], zs = ks.map(avg); if (zs.some(v => v !== v)) continue;
        const pts = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b], q) => proj(N(UX.f(xb[a]), 0), N(UY.f(yb[b]), 1), N(zs[q], 2)));
        quads.push({ pts, ks, depth: pts.reduce((n, p) => n + p[2], 0) / 4, z: zs.reduce((a, b) => a + b, 0) / 4 });
      }
      quads.sort((a, b) => b.depth - a.depth);
      for (const q of quads){ ctx.beginPath(); ctx.moveTo(q.pts[0][0], q.pts[0][1]); for (let k = 1; k < 4; k++) ctx.lineTo(q.pts[k][0], q.pts[k][1]); ctx.closePath();
        ctx.fillStyle = rgb(cmapRGB((q.z - zl) / (zh - zl || 1), div)); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.stroke(); }
      // cells without enough neighbours for a quad are still shown as dots
      const used = new Set(); for (const q of quads) for (const k of q.ks) used.add(k);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){ const k = j * nx + i, z = avg(k); if (z !== z || used.has(k)) continue;
        const pt = proj(N(UX.f(xb[i]), 0), N(UY.f(yb[j]), 1), N(z, 2)); ctx.fillStyle = rgb(cmapRGB((z - zl) / (zh - zl || 1), div)); ctx.beginPath(); ctx.arc(pt[0], pt[1], 3.5, 0, Math.PI * 2); ctx.fill(); }
    } else {
      const ca = cc ? 3 : 2, cl = R[ca][0], cr = R[ca][1] - R[ca][0], n = Math.ceil((i1 - i0 + 1) / stride) + 1, xs = new Float32Array(n), ys = new Float32Array(n), fs = new Float32Array(n); let m = 0;
      for (let i = i0; i <= i1; i += stride){ const p = st.phys(i), xv = UX.f(cx.buf[p]), yv = UY.f(cy.buf[p]), zv = UZ.f(cz.buf[p]); if (xv !== xv || yv !== yv || zv !== zv) continue;
        const q = proj(N(xv, 0), N(yv, 1), N(zv, 2)); xs[m] = q[0]; ys[m] = q[1]; fs[m] = ((cc ? UC.f(cc.buf[p]) : zv) - cl) / cr; m++; }
      drawBuckets(ctx, xs, ys, fs, m, 2.4, div);
    }
    ctx.fillStyle = '#6b6f76'; ctx.textAlign = 'left'; ctx.fillText('drag = rotate · scroll = zoom · double-click = reset', 6, H - 6);
    this.P3 = i => { const p = st.phys(i); return proj(N(UX.f(cx.buf[p]), 0), N(UY.f(cy.buf[p]), 1), N(UZ.f(cz.buf[p]), 2)); };   // live point + trail, on the overlay
  }
  drawOv(){
    const [ctx] = sizeCanvas(this.ov); ctx.clearRect(0, 0, this.ov.width, this.ov.height);
    const st = App.store, P = this.P3; if (!st || !st.n || !P) return;
    const tEnd = App.cursorT !== null ? App.cursorT : st.tMax(), [a0, a1] = trailPoints(st, tEnd, Math.max(0.01, this.spec.trail));
    ctx.lineWidth = 2; for (let i = a0 + 1; i <= a1; i++){ const a = P(i - 1), b = P(i); ctx.strokeStyle = `rgba(255,255,255,${0.2 + 0.7 * (i - a0) / (a1 - a0)})`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const h = P(a1); if (isFinite(h[0])){ ctx.beginPath(); ctx.arc(h[0], h[1], 6, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#ff3b3b'; ctx.stroke(); }
  }
}
panelTypes['3d'] = Plot3DPanel;

/* ── Gauges ─────────────────────────────────────────────────────────────── */
class GaugesPanel extends Panel {
  constructor(spec){ super(spec); this.acceptsChannel = true; spec.tiles = spec.tiles || []; this.box = el('div', 'tiles'); this.body.appendChild(this.box); this.buildHead(); }
  addChannel(name){ if (!this.spec.tiles.includes(name)){ this.spec.tiles.push(name); viewChanged(); this.buildHead(); refreshChannelList(true); } }
  buildHead(){
    this.headCommon([]); this.box.textContent = ''; this.tiles = [];
    for (const name of this.spec.tiles){
      const c = chanOf(name); if (App.store && !c) continue;
      const t = el('div', 'tile'), lbl = el('div', 'lbl', name), val = el('div', 'val', '—'), stt = el('div', 'st'), cv = el('canvas'), mm = el('div', 'mm'), x = el('button', 'x', '✕');
      const mn = el('span'), mx = el('span'); mm.append(mn, mx); t.title = name;
      x.onclick = e => { e.stopPropagation(); this.spec.tiles.splice(this.spec.tiles.indexOf(name), 1); viewChanged(); this.buildHead(); refreshChannelList(true); };
      t.onclick = () => { const tp = App.targetPanel; if (tp && tp.spec.type === 'strip') tp.addChannel(name); };
      t.append(lbl, val, stt, cv, mm, x); this.box.appendChild(t); this.tiles.push({ name, t, val, stt, cv, mn, mx });
    }
  }
  refresh(){
    const st = App.store; if (!st || !st.n) return;
    const tEnd = st.tMax(), i0 = st.lowerBound(tEnd - 30);
    for (const T of this.tiles){
      const c = chanOf(T.name); if (!c) continue;
      const U = unitFor(c), tc = cursorIn(), raw = tc !== null ? st.valueAt(c, tc) : c.last;
      const isState = c.kind === 'state' && UNITS !== 'raw' && stateLabel(c, raw);
      const vTxt = isState ? stateLabel(c, raw) : fmtNum(U.f(raw), U.d, c.kind);
      T.val.classList.toggle('txt', !!isState);
      if (T.vt !== vTxt || T.u !== U.u){ T.val.textContent = vTxt; if (U.u && !isState) T.val.appendChild(el('small', null, U.u)); T.vt = vTxt; T.u = U.u; }
      const seg = scaleFor(c, raw), col = seg ? STATUS_COLORS[seg.c] : null;
      T.val.style.color = col || ''; T.t.style.borderLeftColor = col || 'var(--line)';
      const stTxt = isState ? `state ${Math.round(raw)}` : seg && seg.l ? seg.l : '';
      if (T.stt.textContent !== stTxt){ T.stt.textContent = stTxt; } T.stt.style.color = col || 'var(--text-dim)';
      let lo = Infinity, hi = -Infinity; for (let i = i0; i < st.n; i++){ const v = U.f(c.buf[st.phys(i)]); if (v < lo) lo = v; if (v > hi) hi = v; }
      T.mn.textContent = isFinite(lo) ? 'min ' + fmtNum(lo, U.d, c.kind) : ''; T.mx.textContent = isFinite(hi) ? 'max ' + fmtNum(hi, U.d, c.kind) : '';
      drawSpark(T.cv, c, U.f, i0, lo, hi, col || PALETTE[0]);
    }
  }
}
panelTypes.gauges = GaugesPanel;
function drawSpark(cv, c, f, i0, lo, hi, color){
  const st = App.store, [ctx, W, H] = sizeCanvas(cv); ctx.clearRect(0, 0, W, H);
  if (!W || !isFinite(lo) || st.n - i0 < 2) return; if (hi - lo < 1e-9){ hi += 0.5; lo -= 0.5; }
  const tEnd = st.tMax(), sx = W / 30, sy = (H - 4) / (hi - lo);
  ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.beginPath();
  const stride = Math.max(1, Math.floor((st.n - i0) / (W * 2)));
  for (let i = i0, first = true; i < st.n; i += stride){ const x = W - (tEnd - st.tAt(i)) * sx, y = H - 2 - (f(c.buf[st.phys(i)]) - lo) * sy; if (first){ ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); }
  ctx.stroke();
}

/* ── Cluster: a motorsport-style analog dash ─────────────────────────────────
   Shift-light LED bar across the top; a big analog tach (bezel, painted dial, white numerals, red-orange needle,
   amber/red zones painted on the face up to the redline from Settings › Vehicle) with a gear window and digital speed;
   boost and AFR dials on the left, timing and coolant on the right (bands from Settings › Colour scales where the
   channel has one); race-dash data boxes for acceleration, torque and power along the bottom (15 s peaks).
   The dial faces are drawn once into an off-screen layer; each frame only needles, digits and lights are drawn. */
const CL = { bg: '#09090a', face0: '#17191c', face1: '#0b0c0e', bez0: '#6b7077', bez1: '#1b1d20', ink: '#ece8df', dim: '#8a8780', faint: '#3a3a3c',
  needle: '#ff4a1c', amber: '#ffb000', good: '#43c25a', warn: '#f2a516', bad: '#e8352a', cold: '#4f8fd8', lcd: '#0d0f0c', lcdLine: '#2b2e2a' };
const SIDE_A0 = Math.PI * 5 / 6, SIDE_SW = Math.PI * 4 / 3;   // side dials sweep 240°, leaving room for the readout
const CL_DPR = 2;
const CL_FONT = 'Bahnschrift, "DIN Alternate", "Roboto Condensed", "Arial Narrow", sans-serif';
const CLUSTER_GAUGES = {   // min / max / bands in ECU units; a channel with a colour scale uses that instead of these bands
  map:    { names: ['MAP'], label: 'MAP', min: 0, max: 250, dec: 1, bands: [[100, 190, CL.good, 0.5], [190, 210, CL.warn], [210, 250, CL.bad]] },
  afr:    { names: ['Int. WB AFR'], label: 'AFR', min: 10, max: 20, dec: 1, bands: [[10, 11, CL.warn], [11, 15.5, CL.good, 0.5], [15.5, 16.5, CL.warn], [16.5, 20, CL.bad]] },
  timing: { names: ['Ign. Adv. Final'], label: 'TIMING', min: -10, max: 50, dec: 0, bands: [] },
  iat:    { names: ['Intake Air Temp.'], label: 'AIR', min: -10, max: 90, dec: 0, bands: [[-10, 50, CL.good, 0.5], [50, 65.6, CL.warn], [65.6, 90, CL.bad]] },
  clt:    { names: ['Coolant Temp.'], label: 'WATER', min: 40, max: 120, dec: 0, bands: [[40, 82.2, CL.cold], [82.2, 98.9, CL.good, 0.5], [98.9, 104.4, CL.warn], [104.4, 120, CL.bad]] },
  batt:   { names: ['Battery Voltage'], label: 'BATT', min: 10, max: 16, dec: 1, bands: [[10, 12, CL.bad], [12, 12.8, CL.warn], [12.8, 14.8, CL.good, 0.5], [14.8, 15.2, CL.warn], [15.2, 16, CL.bad]] },
};
class ClusterPanel extends Panel {
  constructor(spec){ super(spec); this.cv = el('canvas'); this.cv.style.background = CL.bg; this.body.appendChild(this.cv); this.anim = {}; this.key = ''; this.layer = null; this.layerKey = ''; this.buildHead(); }
  buildHead(){ this.headCommon(); }
  // h: 0 = fill the window height (a height picked in ⋯ › Height or by dragging the grip replaces it)
  applySize(){ super.applySize(); if (!this.spec.h) this.el.style.height = 'calc(100vh - 18px)'; }
  chan(names){ for (const n of names){ const c = chanOf(n); if (c) return c; } return null; }
  raw(c){ if (!c) return NaN; const st = App.store, tc = cursorIn(); return tc !== null ? st.valueAt(c, tc) : c.last; }
  ease(k, v, rate){ const a = this.anim; if (!isFinite(v)){ a[k] = v; return v; } if (!isFinite(a[k])) a[k] = v;
    const d = v - a[k]; a[k] = Math.abs(d) < Math.max(1e-3, Math.abs(v) * 1e-3) ? v : a[k] + d * (rate || 0.3); if (a[k] !== v) this.moving = true; return a[k]; }
  peak(c, secs){ const st = App.store; if (!st || !c || !st.n) return NaN;
    const pk = `${c.i}|${secs}|${st.version}|${App.cursorT}`, pc = this.pkCache || (this.pkCache = {}); if (pc[c.i] && pc[c.i][0] === pk) return pc[c.i][1];
    const r = this.peakCalc(c, secs, st); pc[c.i] = [pk, r]; return r; }
  peakCalc(c, secs, st){ const tEnd = cursorIn() ?? st.tMax(), i1 = Math.min(st.n - 1, st.lowerBound(tEnd)), i0 = Math.max(0, st.lowerBound(tEnd - secs));
    if (i1 < i0) return NaN; return rangeMinMax(st, c, i0, i1)[1]; }
  layout(W, H){
    const ledY = W < 600 ? 34 : 9, ledH = Math.max(8, Math.min(16, H * 0.028)), top = ledY + ledH + 9,   // phones: below the status box
      stripH = Math.max(54, Math.min(96, H * 0.17)), gh = H - top - stripH - 14;
    if (H > W * 1.15){
      // portrait (phone): tach on top, the six dials in two rows of three below it
      const R = Math.max(40, Math.min(W * 0.43, gh * 0.3)), cx = W / 2, cy = top + R * 1.1;
      const gy0 = cy + R * 1.12, rowH = (H - stripH - 14 - gy0) / 2, colW = W / 3, gr = Math.max(22, Math.min(colW * 0.4, rowH * 0.42));
      const pos = {}; ['l', 'r'].forEach((s, row) => [0, 1, 2].forEach(i => { pos[s + i] = [colW * (i + 0.5), gy0 + rowH * (row + 0.5)]; }));
      return { W, H, ledY, ledH, top, stripH, gh, R, cx, cy, gr, pos, y0: H - stripH - 4 };
    }
    const R = Math.max(40, Math.min(gh * 0.5, W * 0.21)), cx = W / 2, cy = top + gh / 2;
    const side = cx - R * 1.08, gr = Math.max(24, Math.min(side * 0.42, gh / 6 - 9));
    const lx = side / 2 + 4, rx = W - lx, gys = [top + gh / 6, top + gh / 2, top + gh * 5 / 6], pos = {};
    [0, 1, 2].forEach(i => { pos['l' + i] = [lx, gys[i]]; pos['r' + i] = [rx, gys[i]]; });
    return { W, H, ledY, ledH, top, stripH, gh, R, cx, cy, gr, pos, y0: H - stripH - 4 };
  }
  // left: MAP, AFR, timing · right: intake air, coolant, battery
  sides(){ return [['map', 'l0'], ['afr', 'l1'], ['timing', 'l2'], ['iat', 'r0'], ['clt', 'r1'], ['batt', 'r2']]; }
  dialPos(L, slot){ return L.pos[slot]; }
  // ── static layer: faces, ticks, numerals, painted zones, labels, empty LED housings and data boxes
  drawLayer(L){
    const dpr = Math.min(devicePixelRatio || 1, CL_DPR), cv = this.layer || (this.layer = document.createElement('canvas'));
    cv.width = Math.round(L.W * dpr); cv.height = Math.round(L.H * dpr);
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // background with a soft vignette
    const bg = ctx.createRadialGradient(L.cx, L.cy, L.R * 0.2, L.cx, L.cy, Math.max(L.W, L.H) * 0.75); bg.addColorStop(0, '#121315'); bg.addColorStop(1, CL.bg);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, L.W, L.H);
    const V = Settings.vehicle, red = V.redline || 7000, rmax = Math.ceil((red + 1000) / 1000) * 1000;
    this.dialFace(ctx, L.cx, L.cy, L.R, { lo: 0, hi: rmax, major: 1000, minor: 250, mid: 500, fmt: v => String(v / 1000),
      zones: [[red - 500, red, CL.amber], [red, rmax, CL.bad]], redFrom: red, title: '×1000 r/min', big: true });
    for (const [key, slot] of this.sides()){ const [x, y] = this.dialPos(L, slot), G = CLUSTER_GAUGES[key], c = this.chan(G.names); if (!c) continue;
      const g = this.sideSpec(key, c); this.dialFace(ctx, x, y, L.gr, { lo: g.lo, hi: g.hi, major: g.step, minor: g.step / 2, fmt: v => fmtNum(v, 0), zones: g.bands, a0: SIDE_A0, sw: SIDE_SW, title: G.label + (g.U.u && g.U.u.toUpperCase() !== G.label ? '  ' + g.U.u : '') }); }
    // shift-light housings
    const n = 10, lw = Math.min(L.W * (L.W < 600 ? 0.9 : 0.5), 420), gap = 6, d = (lw - gap * (n - 1)) / n, x0 = L.cx - lw / 2;
    for (let i = 0; i < n; i++){ ctx.fillStyle = '#141416'; ctx.strokeStyle = '#26272a'; ctx.lineWidth = 1; this.rr(ctx, x0 + i * (d + gap), L.ledY, d, L.ledH, 3); ctx.fill(); ctx.stroke(); }
    this.leds = { n, x0, d, gap, y: L.ledY, h: L.ledH };
    // data boxes
    const bw = (L.W - 40) / 3;
    this.boxes = [0, 1, 2].map(i => ({ x: 10 + i * (bw + 10), y: L.y0, w: bw, h: L.stripH }));
    for (const b of this.boxes){ ctx.fillStyle = '#0f1012'; ctx.strokeStyle = '#26282c'; ctx.lineWidth = 1; this.rr(ctx, b.x + 0.5, b.y + 0.5, b.w, b.h, 6); ctx.fill(); ctx.stroke(); }
    return cv;
  }
  sideSpec(key, c){
    const G = CLUSTER_GAUGES[key], U = unitFor(c), f = v => U.f(v);
    const lo = f(G.min), hi = f(G.max), step = niceStep(Math.abs(hi - lo), 5);
    let bands = G.bands.map(b => [f(b[0]), f(b[1]), b[2], b[3]]);
    const sc = Settings.scales[c.name];
    if (sc){ let prev = G.min; bands = [];
      for (const seg of sc){ const a = Math.max(prev, G.min), z = Math.min(seg.max, G.max), col = STATUS_COLORS[seg.c];
        if (z > a && col) bands.push([f(a), f(z), seg.c === 'good' ? CL.good : seg.c === 'warning' ? CL.warn : seg.c === 'critical' ? CL.bad : CL.cold, seg.c === 'good' ? 0.5 : 1]); prev = seg.max; } }
    return { U, lo: Math.min(lo, hi), hi: Math.max(lo, hi), step, bands };
  }
  rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  dialFace(ctx, cx, cy, r, o){
    const A0 = o.a0 ?? Math.PI * 0.75, SW = o.sw ?? Math.PI * 1.5, ang = v => A0 + SW * (v - o.lo) / (o.hi - o.lo);
    // bezel: brushed ring, then the face
    const bz = ctx.createLinearGradient(cx, cy - r, cx, cy + r); bz.addColorStop(0, CL.bez0); bz.addColorStop(0.5, CL.bez1); bz.addColorStop(1, '#45494f');
    ctx.fillStyle = bz; ctx.beginPath(); ctx.arc(cx, cy, r * 1.06, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#050506'; ctx.beginPath(); ctx.arc(cx, cy, r * 1.015, 0, Math.PI * 2); ctx.fill();
    const fc = ctx.createRadialGradient(cx, cy - r * 0.3, r * 0.1, cx, cy, r); fc.addColorStop(0, CL.face0); fc.addColorStop(1, CL.face1);
    ctx.fillStyle = fc; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    // painted zones just inside the ticks
    const zr = r * 0.9, zw = r * (o.big ? 0.045 : 0.06);
    for (const [a, z, col, al] of o.zones || []){ const A = Math.max(o.lo, Math.min(a, z)), Z = Math.min(o.hi, Math.max(a, z)); if (Z <= A) continue;
      ctx.globalAlpha = al ?? 0.9; ctx.strokeStyle = col; ctx.lineWidth = zw; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.arc(cx, cy, zr, ang(A), ang(Z)); ctx.stroke(); }
    ctx.globalAlpha = 1;
    // ticks
    const tick = (v, len, w, col) => { const a = ang(v), r1 = r * 0.965, r0 = r1 - len; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.stroke(); };
    const eps = (o.hi - o.lo) * 1e-6, first = Math.ceil((o.lo - eps) / o.minor) * o.minor;
    for (let v = first; v <= o.hi + eps; v += o.minor){
      const isMaj = Math.abs(v / o.major - Math.round(v / o.major)) < 1e-6, isMid = o.mid && Math.abs(v / o.mid - Math.round(v / o.mid)) < 1e-6;
      const col = o.redFrom !== undefined && v >= o.redFrom - eps ? CL.bad : isMaj ? CL.ink : '#9a978f';
      if (isMaj) tick(v, r * (o.big ? 0.13 : 0.16), Math.max(2, r * (o.big ? 0.022 : 0.035)), col);
      else if (isMid) tick(v, r * 0.085, Math.max(1.5, r * 0.013), col);
      else tick(v, r * 0.05, 1, col);
    }
    // numerals
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.max(9, r * (o.big ? 0.14 : 0.2))}px ${CL_FONT}`;
    for (let v = Math.ceil((o.lo - eps) / o.major) * o.major; v <= o.hi + eps; v += o.major){
      const a = ang(v), rt = r * (o.big ? 0.69 : 0.62);
      ctx.fillStyle = o.redFrom !== undefined && v >= o.redFrom - eps ? CL.bad : CL.ink;
      ctx.fillText(o.fmt(Math.round(v / o.major * 1e6) / 1e6 * o.major), cx + Math.cos(a) * rt, cy + Math.sin(a) * rt);
    }
    // title
    ctx.font = `600 ${Math.max(8, r * (o.big ? 0.06 : 0.13))}px ${CL_FONT}`; ctx.fillStyle = CL.dim;
    ctx.fillText(o.title, cx, cy + (o.big ? -r * 0.3 : r * 0.3));
  }
  ledSprite(col, S){
    const k = col + '|' + S.d + '|' + S.h + '|' + devicePixelRatio, m = this.sprites || (this.sprites = {}); if (m[k]) return m[k];
    const dpr = Math.min(devicePixelRatio || 1, CL_DPR), c = document.createElement('canvas'), w = S.d + 24, h = S.h + 24;
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr); const x = c.getContext('2d'); x.scale(dpr, dpr);
    x.fillStyle = col; x.shadowColor = col; x.shadowBlur = 10; this.rr(x, 13, 13, S.d - 2, S.h - 2, 2); x.fill();
    return (m[k] = c);
  }
  hubSprite(hr){   // needle hub, drawn once per size (a gradient per needle per frame adds up on a phone)
    const dpr = Math.min(devicePixelRatio || 1, CL_DPR), k = hr.toFixed(2) + '|' + dpr, m = this.hubs || (this.hubs = {}); if (m[k]) return m[k];
    const c = document.createElement('canvas'), s = 2 * hr + 2; c.width = Math.ceil(s * dpr); c.height = Math.ceil(s * dpr);
    const x = c.getContext('2d'); x.scale(c.width / s, c.height / s); const o = hr + 1;
    const hg = x.createRadialGradient(o - hr * 0.3, o - hr * 0.3, hr * 0.1, o, o, hr); hg.addColorStop(0, '#4a4d52'); hg.addColorStop(1, '#111214');
    x.fillStyle = hg; x.beginPath(); x.arc(o, o, hr, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#000'; x.lineWidth = 1; x.stroke();
    return (m[k] = c);
  }
  needle(ctx, cx, cy, r, a, len){
    const tip = r * len, tail = r * 0.16, w = Math.max(2.5, r * 0.035), c = Math.cos(a), s = Math.sin(a), px = -s, py = c;
    const poly = off => { ctx.beginPath(); ctx.moveTo(cx + off + c * tip, cy + off + s * tip); ctx.lineTo(cx + off - c * tail + px * w, cy + off - s * tail + py * w); ctx.lineTo(cx + off - c * tail - px * w, cy + off - s * tail - py * w); ctx.closePath(); };
    ctx.fillStyle = 'rgba(0,0,0,.55)'; poly(r * 0.02); ctx.fill();
    ctx.fillStyle = CL.needle; poly(0); ctx.fill();
    const hr = Math.max(4, r * 0.085), hub = this.hubSprite(hr); ctx.drawImage(hub, cx - hr - 1, cy - hr - 1, 2 * hr + 2, 2 * hr + 2);
  }
  lcd(ctx, x, y, w, h, txt, col, sz){
    ctx.fillStyle = CL.lcd; ctx.strokeStyle = CL.lcdLine; ctx.lineWidth = 1; this.rr(ctx, x - w / 2, y - h / 2, w, h, Math.min(6, h * 0.15)); ctx.fill(); ctx.stroke();
    ctx.font = `700 ${sz || h * 0.72}px ${CL_FONT}`; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y + h * 0.04);
  }
  // Screen regions that change independently. Only regions whose shown values changed are repainted (background restored
  // from the static layer first), so a needle settling or a digit ticking costs a small patch, not the whole screen.
  regions(L){
    const R = L.R, sq = (x, y, r) => ({ x: x - r, y: y - r, w: 2 * r, h: 2 * r }), regs = { tach: sq(L.cx, L.cy, R * 1.03) };
    for (const [key, slot] of this.sides()){ const [x, y] = this.dialPos(L, slot); regs['g_' + key] = sq(x, y, L.gr * 1.06); }
    const S = this.leds; if (S) regs.leds = { x: S.x0 - 13, y: S.y - 13, w: S.n * (S.d + S.gap) + 26, h: S.h + 26 };
    (this.boxes || []).forEach((b, i) => regs['box' + i] = { x: b.x, y: b.y, w: b.w, h: b.h });
    const dpr = this.cv.width / L.W;   // snap to whole device pixels so patches never leave seams
    for (const r of Object.values(regs)){ const x0 = Math.max(0, Math.floor(r.x * dpr)), y0 = Math.max(0, Math.floor(r.y * dpr)), x1 = Math.min(this.cv.width, Math.ceil((r.x + r.w) * dpr)), y1 = Math.min(this.cv.height, Math.ceil((r.y + r.h) * dpr));
      Object.assign(r, { px: x0, py: y0, pw: Math.max(0, x1 - x0), ph: Math.max(0, y1 - y0), x: x0 / dpr, y: y0 / dpr, w: (x1 - x0) / dpr, h: (y1 - y0) / dpr, k: null }); }
    const names = Object.keys(regs), hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    for (const n of names) regs[n].ov = names.filter(m => m !== n && hit(regs[n], regs[m]));
    return regs;
  }
  draw(){
    const st = App.store, cw = this.cv.clientWidth, ch = this.cv.clientHeight, red = Settings.vehicle.redline || 7000, rmax = Math.ceil((red + 1000) / 1000) * 1000;
    const key = `${st ? st.version : -1}|${cw}|${ch}|${App.cursorT}|${App.styleRev || 0}|${devicePixelRatio}`;
    if (key === this.key && !this.moving) return; this.key = key; this.moving = false;
    const [ctx, W, H] = sizeCanvas(this.cv, CL_DPR); if (W < 160 || H < 120){ ctx.clearRect(0, 0, W, H); this.layerKey = ''; return; }
    const L = this.layout(W, H), lk = `${W}|${H}|${this.cv.width}|${App.styleRev || 0}|${UNITS}|${red}|${st ? st.chans.length : 0}`;
    let full = false;
    if (lk !== this.layerKey){ this.layerKey = lk; this.drawLayer(L); this.regs = this.regions(L); full = true; }
    const A0 = Math.PI * 0.75, SW = Math.PI * 1.5, R = L.R, items = [];
    // tach: needle, gear and speed windows, digital rpm
    const rpm = this.ease('rpm', this.raw(chanOf('RPM')), 0.45);
    const gC = chanOf('Gear (calc)'), gear = this.raw(gC), gTxt = gC && isFinite(gear) ? (gear > 0 ? String(Math.round(gear)) : 'N') : '–';
    const spC = this.chan(SPEED_NAMES), spU = spC ? unitFor(spC) : null, sp = spC ? this.ease('spd', spU.f(this.raw(spC)), 0.35) : NaN;
    const spTxt = isFinite(sp) ? String(Math.round(sp)) : '—', rpmTxt = isFinite(rpm) ? (Math.round(rpm / 10) * 10).toLocaleString() : '';
    const ta = isFinite(rpm) ? Math.round((A0 + SW * Math.max(0, Math.min(1.02, rpm / rmax))) * 2000) / 2000 : NaN;   // quantised: the repaint key and the drawing agree
    items.push(['tach', `${gTxt}|${spTxt}|${rpmTxt}|${rpm >= red}|${ta}`, () => {
      ctx.font = `600 ${Math.max(8, R * 0.05)}px ${CL_FONT}`; ctx.fillStyle = CL.dim; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('GEAR', L.cx - R * 0.2, L.cy + R * 0.2);
      this.lcd(ctx, L.cx - R * 0.2, L.cy + R * 0.42, R * 0.3, R * 0.3, gTxt, CL.amber, R * 0.25);
      ctx.font = `600 ${Math.max(8, R * 0.05)}px ${CL_FONT}`; ctx.fillStyle = CL.dim; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(spU ? spU.u.toUpperCase() : 'SPEED', L.cx + R * 0.2, L.cy + R * 0.2);
      this.lcd(ctx, L.cx + R * 0.2, L.cy + R * 0.42, R * 0.3, R * 0.3, spTxt, CL.ink, R * 0.2);
      ctx.font = `600 ${R * 0.11}px ${CL_FONT}`; ctx.fillStyle = rpm >= red ? CL.bad : CL.ink; ctx.textAlign = 'center'; ctx.fillText(rpmTxt, L.cx, L.cy + R * 0.76);
      ctx.font = `600 ${Math.max(8, R * 0.045)}px ${CL_FONT}`; ctx.fillStyle = CL.dim; ctx.fillText('RPM', L.cx, L.cy + R * 0.86);
      if (isFinite(ta)) this.needle(ctx, L.cx, L.cy, R, ta, 0.93);
    }]);
    // side dials
    for (const [gk, slot] of this.sides()){ const [x, y] = this.dialPos(L, slot), G = CLUSTER_GAUGES[gk], c = this.chan(G.names); if (!c) continue;
      const g = this.sideSpec(gk, c), raw = this.raw(c);
      const v = this.ease('g_' + gk, g.U.f(raw), 0.35), fr = isFinite(v) ? Math.round(Math.max(-0.02, Math.min(1.02, (v - g.lo) / (g.hi - g.lo))) * 2000) / 2000 : NaN;
      const band = g.bands.find(b => v >= Math.min(b[0], b[1]) && v <= Math.max(b[0], b[1])), col = band && band[2] !== CL.good ? band[2] : CL.amber;
      const txt = isFinite(v) ? fmtNum(v, G.dec ?? 0, c.kind) : '—';
      items.push(['g_' + gk, `${txt}|${col}|${fr}`, () => {
        this.lcd(ctx, x, y + L.gr * 0.63, L.gr * 0.62, L.gr * 0.26, txt, col);
        if (isFinite(fr)) this.needle(ctx, x, y, L.gr, SIDE_A0 + SIDE_SW * fr, 0.9);
      }]);
    }
    // shift lights: 4 green, 3 amber, 3 red from redline − 1800; all flash red at the redline
    const S = this.leds; if (S){ const start = red - 1800, lit = isFinite(rpm) ? Math.floor((rpm - start) / 1800 * S.n + 0.5) : 0, flash = rpm >= red;
      const on = flash ? Math.floor(performance.now() / 90) % 2 === 0 : true; if (flash) this.moving = true;
      items.push(['leds', flash ? 'F' + on : 'L' + Math.max(0, Math.min(S.n, lit)), () => {
        for (let i = 0; i < S.n; i++){ const lightOn = flash ? on : i < lit; if (!lightOn) continue;
          const col = flash ? CL.bad : i < 4 ? '#36d15a' : i < 7 ? CL.amber : CL.bad;
          ctx.drawImage(this.ledSprite(col, S), S.x0 + i * (S.d + S.gap) - 12, S.y - 12, S.d + 24, S.h + 24); }
      }]); }
    // data boxes
    const B = this.boxes || [];
    if (B.length === 3){
      const spec = [['ACCEL', chanOf('Accel'), { min: -1, max: 1, centre: true }], ['TORQUE', chanOf('Torque (est.)'), { min: 0, max: UNITS === 'imperial' ? 400 : 540, peak: true }], ['POWER', chanOf('Power (est.)'), { min: 0, max: UNITS === 'imperial' ? 400 : 300, peak: true }]];
      spec.forEach(([label, c, o], i) => {
        const U = c ? unitFor(c) : null, v = c ? this.ease('b_' + label, U.f(this.raw(c)), 0.3) : NaN, pk = c && o.peak ? U.f(this.peak(c, 15)) : NaN;
        const k = c ? `${isFinite(v) ? fmtNum(v, o.centre ? 2 : 0, c.kind) : '-'}|${isFinite(pk) ? Math.round(pk) : ''}|${this.segs(v, o)}` : 'none';
        items.push(['box' + i, k, () => this.dataBox(ctx, B[i], label, c, o, v, pk)]);
      });
    }
    // paint: everything on a full redraw, otherwise only changed regions (plus any region overlapping one that changed)
    const regs = this.regs || {};
    let todo = items;
    if (full){ ctx.clearRect(0, 0, W, H); ctx.drawImage(this.layer, 0, 0, W, H); }
    else {
      const set = new Set(items.filter(([n, k]) => !regs[n] || regs[n].k !== k).map(([n]) => n));
      for (let grew = true; grew;){ grew = false; for (const n of [...set]) for (const m of (regs[n] && regs[n].ov) || []) if (!set.has(m)){ set.add(m); grew = true; } }
      todo = items.filter(([n]) => set.has(n));
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (const [n] of todo){ const r = regs[n]; if (r && r.pw && r.ph){ ctx.clearRect(r.px, r.py, r.pw, r.ph); ctx.drawImage(this.layer, r.px, r.py, r.pw, r.ph, r.px, r.py, r.pw, r.ph); } }
      ctx.restore();
    }
    for (const [n, k, paint] of todo){ const r = regs[n];
      if (r){ ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); }
      paint(); if (r){ ctx.restore(); r.k = k; } }
  }
  segs(v, o, n = 24){   // which bar segments are lit (also the repaint key, so the key and the drawing always agree)
    const fr = q => Math.max(0, Math.min(1, (q - o.min) / (o.max - o.min))), fz = o.centre ? fr(0) : 0, fv = isFinite(v) ? fr(v) : fz; let s = '';
    for (let i = 0; i < n; i++){ const a = i / n, z = (i + 1) / n; s += (fv >= fz ? (a >= fz - 1e-9 && z <= fv + 0.5 / n) : (z <= fz + 1e-9 && a >= fv - 0.5 / n)) ? '1' : '0'; }
    return s;
  }
  dataBox(ctx, b, label, c, o, v, pk){
    const pad = Math.max(10, b.h * 0.16);
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.font = `600 ${Math.max(9, b.h * 0.15)}px ${CL_FONT}`; ctx.fillStyle = CL.dim; ctx.fillText(label, b.x + pad, b.y + pad + b.h * 0.08);
    if (!c) return;
    const U = unitFor(c);
    if (o.peak){ const p = pk; if (isFinite(p)){ const txt = 'PK ' + fmtNum(p, 0, c.kind), lw = ctx.measureText(label).width, pw = ctx.measureText(txt).width;
      ctx.textAlign = 'right'; ctx.fillStyle = CL.amber;
      if (lw + pw + 10 < b.w - 2 * pad) ctx.fillText(txt, b.x + b.w - pad, b.y + pad + b.h * 0.08);
      else { ctx.font = `600 ${Math.max(9, b.h * 0.12)}px ${CL_FONT}`; ctx.textBaseline = 'bottom'; ctx.fillText(txt, b.x + b.w - pad, b.y + b.h - 3); ctx.textBaseline = 'alphabetic'; } } }
    // value, right-aligned like a race dash
    ctx.textAlign = 'right'; ctx.font = `600 ${b.h * 0.15}px ${CL_FONT}`; ctx.fillStyle = CL.dim; const uw = ctx.measureText(U.u).width;
    ctx.fillText(U.u, b.x + b.w - pad, b.y + b.h * 0.66);
    ctx.font = `600 ${b.h * 0.42}px ${CL_FONT}`; ctx.fillStyle = CL.ink;
    ctx.fillText(isFinite(v) ? fmtNum(v, o.centre ? 2 : 0, c.kind) : '—', b.x + b.w - pad - uw - 6, b.y + b.h * 0.66);
    // segmented bar
    const n = 24, gx = 2, bx = b.x + pad, bw = b.w - 2 * pad, sw = (bw - gx * (n - 1)) / n, by = b.y + b.h * 0.76, bh = Math.max(4, b.h * 0.1);
    const segs = this.segs(v, o), fz = o.centre ? Math.max(0, Math.min(1, (0 - o.min) / (o.max - o.min))) : 0, fv = isFinite(v) ? Math.max(0, Math.min(1, (v - o.min) / (o.max - o.min))) : fz;
    for (let i = 0; i < n; i++){ const a = i / n, on = segs[i] === '1';
      ctx.fillStyle = on ? (o.centre ? (fv >= fz ? CL.good : CL.amber) : (a > 0.8 ? CL.bad : a > 0.6 ? CL.amber : CL.good)) : '#1b1c1f';
      ctx.fillRect(bx + i * (sw + gx), by, sw, bh); }
  }
}
panelTypes.cluster = ClusterPanel;

/* ═══ Tuning engine (from ME442 Tune): definitions, table registry, verified writes, VE autotune ═══ */
// MEITE definition for ME442-V2B-PNP, version 62 (firmware 4.2.1): tables and channel text values.
// Columns — tables: [id, name, category, type, rows, cols, in0 link, in1 link, out link, in0 name, in1 name, out name]
// links: [id, name, unit?, DataTypeSet?, {value: text}?]
const BUILTIN_V62 = { meta: { product: 'ME442-V2B-PNP', model: 'GENERIC', version: '62' }, roles: { ve: 4353, ign: 4100, afr: 4352 }, map2: [4110, 4380, 4510, 4511],
  tables: [[4096,"Ign. Dwell","Ignition","T16x16",16,16,1,18,512,"RPM","Batt. Voltage","Base Dwell"],[4100,"Ign. Adv. (Pri 1)","Ignition","T16x16",16,16,1,9,1007,"RPM","Pri. Load","Base Adv. Angle(1)"],[4101,"Ign. Adv (Sec)","Ignition","T16x16",16,16,1,10,531,"RPM","Sec.. Load","Base Add. Adv. Angle"],[4102,"Ign. Adv. CLT Add","Environmental","T1x16",1,16,14,0,533,"CLT","","Add"],[4103,"Ign. Adv. IAT Add","Environmental","T1x16",1,16,16,0,534,"IAT","","Add"],[4104,"Ign. Adv. Sec. Load Trim","Ignition","T1x16",1,16,10,0,535,"Sec. Load","","Trim"],[4110,"Ign. Adv. (Pri 2)","Ignition","T16x16",16,16,1,9,1008,"RPM","Pri. Load","Base Adv. Angle(2)"],[4111,"Ign. Adv. - Flex","Ignition","T16x16",16,16,1,9,842,"RPM","Pri. Load","Flex Adv. Angle"],[4300,"Inj. Angle","Injection","T1x16",1,16,1,0,1026,"RPM","","Inj Angle"],[4340,"Sec. Inj. Dead Time","Injection","T1x16",1,16,18,0,570,"Batt. Voltage","","Sec. Inj. Dead Time"],[4341,"Sec. Inj. Perc.","Injection","T16x16",16,16,1,9,571,"RPM","Pri. Load","Sec. Inj. Perc."],[4352,"Inj. Target AFR","Lambda Control","T16x16",16,16,1,9,581,"RPM","Pri. Load","AFR"],[4353,"Inj. Base VE (1)","Injection","T16x16",16,16,1,9,1009,"RPM","Pri. Load","Base VE(1)"],[4354,"Inj. Add VE","Injection","T16x16",16,16,1,10,583,"RPM","Sec. Load","Total VE"],[4355,"Inj. CLT Trim","Environmental","T1x16",1,16,14,0,587,"CLT","","Trim"],[4356,"Inj. IAT Trim","Environmental","T1x16",1,16,16,0,588,"IAT","","Trim"],[4357,"Inj. AE Trim","Accel. Enrich","T1x16",1,16,32,0,620,"Acc. Delta","","Enrich."],[4358,"Inj. Idle Trim","Idle","T1x16",1,16,654,0,589,"PWM Idle Duty","","Trim"],[4359,"Inj. Sec. Load Trim","Injection","T1x16",1,16,10,0,590,"Sec. Load","","Enrich."],[4360,"Inj. Knock Trim","Knock Control","T1x16",1,16,703,0,591,"Knock Level","","Trim"],[4361,"Inj. Dead Time","Injection","T1x16",1,16,18,0,597,"Batt. Voltage","","Inj. Dead Time Add"],[4380,"Inj. Base VE (2)","Injection","T16x16",16,16,1,9,1010,"RPM","Pri. Load","Base VE(2)"],[4381,"Inj. Flex - Base VE","Injection","T16x16",16,16,1,9,840,"RPM","Pri. Load","Flex VE"],[4382,"Inj. Flex - Target AFR","Lambda Control","T16x16",16,16,1,9,841,"RPM","Pri. Load","Flex AFR"],[4400,"Start. Inj. Crank Trim","Startup","T1x16",1,16,14,0,836,"CLT","","Trim"],[4401,"Start. Inj. ASE Trim","Startup","T1x16",1,16,14,0,601,"CLT","","Trim"],[4402,"Start. Inj. ASE Decay Time","Startup","T1x16",1,16,14,0,602,"CLT","","Decay Time"],[4403,"Start. Inj. Priming Pulse","Startup","T1x16",1,16,14,0,604,"CLT","","Priming Pulse"],[4404,"Start. Inj. Flex - Crank Trim","Startup","T1x16",1,16,14,0,846,"CLT","","Trim"],[4405,"Start. Inj. Flex - ASE Trim","Startup","T1x16",1,16,14,0,848,"CLT","","Trim"],[4406,"Start. Inj. Flex - Priming Pulse","Startup","T1x16",1,16,14,0,845,"CLT","","PW"],[4440,"AE RPM Clamp Trim","Accel. Enrich","T1x16",1,16,1,0,621,"RPM","","RPM Clamp Trim"],[4441,"AE CLT Trim","Accel. Enrich","T1x16",1,16,14,0,624,"CLT","","AE CLT Trim"],[4460,"Lim. RPM","Limiters","T1x16",1,16,14,0,630,"CLT","","RPM Limit"],[4480,"Idle Ign. Adv. Spark Scatter","Idle","T1x16",1,16,658,0,650,"Target RPM Error","","Ign Add"],[4481,"Idle OL Duty","Idle","T1x16",1,16,14,0,651,"CLT","","PWM Duty"],[4482,"Idle Target RPM","Idle","T1x16",1,16,14,0,652,"CLT","","Target RPM"],[4483,"Idle Flex - OL Duty","Idle","T1x16",1,16,14,0,847,"CLT","","Trim"],[4484,"Idle Batt. V Duty Trim","Idle","T1x16",1,16,18,0,659,"Battery Voltage","","Trim"],[4490,"Knock Acc. Val.","Knock Control","T1x16",1,16,1,0,700,"RPM","","Knock Acc. Lvl. Raw"],[4491,"Knock CLT Scale","Knock Control","T1x16",1,16,14,0,701,"CLT","","Knock Lvl. Scaling"],[4500,"Boost OL Duty(1)","Boost","T16x16",16,16,1,8,1003,"RPM","TPS","Boost Duty(1)"],[4501,"Boost Target MAP(1)","Boost","T16x16",16,16,1,8,1005,"RPM","TPS","Target Boost(1)"],[4502,"Boost CL Init Duty","Boost","T16x16",16,16,1,8,752,"RPM","TPS","Initial Duty"],[4503,"Boost Target Gear Limit","Boost","T1x16",1,16,941,0,759,"Curr. Gear","","CL MAP Clamp"],[4510,"Boost OL Duty(2)","Boost","T16x16",16,16,1,8,1004,"RPM","TPS","Boost Duty(2)"],[4511,"Boost Target MAP(2)","Boost","T16x16",16,16,1,8,1006,"RPM","TPS","Target Boost(2)"],[4512,"Boost Flex - OL Duty","Boost","T16x16",16,16,1,8,843,"RPM","TPS","Duty"],[4513,"Boost Flex - CL Target MAP","Boost","T16x16",16,16,1,8,844,"RPM","TPS","Target Boost"],[4520,"Lambda LTT Trim","Lambda Control","T16x16",16,16,1,9,902,"RPM","Pri. Load","WB LTT"],[4521,"Lambda LTT Conf.","Lambda Control","T16x16",16,16,1,9,3000,"RPM","Pri. Load","Dummy"],[4530,"VVT 1 Cam Target Adv.","VVT","T16x16",16,16,1,9,993,"RPM","Pri. Load","Target Adv 1"],[4531,"VVT 2 Cam Target Adv.","VVT","T16x16",16,16,1,9,993,"RPM","Pri. Load","Target Adv 2"],[4540,"GPT 3D 1","GPTs","T16x16",16,16,2080,2081,2089,"In 1","In 2","Out"],[4541,"GPT 3D 2","GPTs","T16x16",16,16,2082,2083,2090,"In 1","In 2","Out"],[4542,"GPT 3D 3","GPTs","T16x16",16,16,2084,2085,2091,"In 1","In 2","Out"],[4543,"GPT 2D 1","GPTs","T1x16",1,16,2086,0,2092,"In","","Out"],[4544,"GPT 2D 2","GPTs","T1x16",1,16,2087,0,2093,"In","","Out"],[4545,"GPT 2D 3","GPTs","T1x16",1,16,2088,0,2094,"In","","Out"],[4565,"AE TPS Equiv. Load","Accel. Enrich","T1x16",1,16,913,0,914,"TPS","","Equiv. Load"],[4566,"Pedal Pos. Req.","DBW","T1x16",1,16,917,0,928,"PPS","","PPS Final"],[4567,"Spring Comp.","DBW","T1x16",1,16,923,0,912,"TPPS","","Spring Comp."],[4568,"Friction Comp.","DBW","T1x16",1,16,923,0,911,"TPPS","","Friction Comp."],[4580,"CLT Out Delay","System","T1x16",1,16,14,0,2190,"CLT","","Pulse(ms)"],[4590,"EPS: Oil P Limit","Engine Protection","T1x16",1,16,1,0,2272,"RPM","","Press."],[4595,"Launch Ctrl. Inj. Trim","Motorsport","T16x16",16,16,1,913,983,"RPM","Equiv. Load In","Launch Ctrl. Inj. Trim"],[4596,"Launch Ctrl. Ign. Mod","Motorsport","T16x16",16,16,1,913,984,"RPM","Equiv. Load In","Launch Ctrl. Ign. Mod"],[4597,"Launch Ctrl. VSS RPM Limit","Motorsport","T1x16",1,16,940,0,985,"VSS Speed","","Launch Ctrl. RPM Limit"],[4600,"Gear Shift Inj. Trim","Gear Shift","T1x16",1,16,941,0,2299,"VSS Gear","","Gear Shift Inj. Trim"],[4601,"Gear Shift Ign. Add","Gear Shift","T1x16",1,16,941,0,2300,"VSS Gear","","Gear Shift Ign. Add"],[4602,"Gear Shift Perc.","Gear Shift","T1x16",1,16,941,0,2296,"VSS Gear","","Gear Shift Perc"],[4603,"Gear Shift Dur.","Gear Shift","T1x16",1,16,941,0,2297,"VSS Gear","","Gear Shift Dur"],[4604,"Gear Shift Re-Add Dur.","Gear Shift","T1x16",1,16,941,0,2298,"VSS Gear","","Gear Shift ReAdd"],[4608,"TPS HRT","HRTs","T1x16",1,16,7,0,8,"TPS Raw","","TPS (%)"],[4609,"MAP HRT","HRTs","T1x16",1,16,5,0,6,"MAP Raw","","MAP"],[4610,"CLT HRT","HRTs","T1x16",1,16,13,0,14,"CLT Raw","","CLT"],[4611,"IAT HRT","HRTs","T1x16",1,16,15,0,16,"IAT Raw","","IAT"],[4612,"VBAT HRT","HRTs","T1x16",1,16,17,0,18,"VBAT Raw","","VBAT (V)"],[4613,"WBO2 HRT","HRTs","T1x16",1,16,11,0,900,"O2 Raw","","WBO2 Curr. AFR"],[4614,"DBW A Pedal Pos. 1 HRT","DBW","T1x16",1,16,23,0,926,"PPS1 Raw","","PPS1 Val"],[4615,"DBW A Pedal Pos. 2 HRT","DBW","T1x16",1,16,24,0,927,"PPS2 Raw","","PPS2 Val"],[4616,"DBW A Throttle Pos 1 HRT","DBW","T1x16",1,16,25,0,924,"TPPS1 Raw","","TPPS1 Val"],[4617,"DBW A Throttle Pos 2 HRT","DBW","T1x16",1,16,26,0,925,"TPPS2 Raw","","TPPS2 Val"],[4619,"Oil Temp. HRT","HRTs","T1x16",1,16,28,0,29,"Oil Temp. Raw","","Oil Temp."],[4620,"Oil Press. HRT","HRTs","T1x16",1,16,30,0,31,"Oil Press. Raw","","Oil Press."],[4621,"Fuel Press. HRT","HRTs","T1x16",1,16,36,0,37,"Fuel Press. Raw","","Fuel Press."],[4622,"Ana Spr. 1 HRT","HRTs","T1x16",1,16,19,0,20,"Ana Spr. 1 Raw","","Ana Spr. 1 Val"],[4623,"Ana Spr. 2 HRT","HRTs","T1x16",1,16,21,0,22,"Ana Spr. 2 Raw","","Ana Spr. 2 Val"]],
  links: [[1,"RPM"],[2,"Sync status","","",{"0":"Not Sync'd","1":"Crank Sync","2":"Full"}],[3,"Lost sync count"],[4,"Injector duty","%","",0],[5,"MAP Raw","","ADCRaw",0],[6,"MAP"],[7,"TPS Raw","","ADCRaw",0],[8,"TPS","%","",0],[9,"Primary Load","%","",0],[10,"Secondary Load","%","",0],[11,"O2 Raw","","ADCRaw",0],[12,"O2 Val","V","",0],[13,"Coolant Temp. Raw","","ADCRaw",0],[14,"Coolant Temp."],[15,"Intake Air Temp. Raw","","ADCRaw",0],[16,"Intake Air Temp."],[17,"Battery Voltage Raw","","ADCRaw",0],[18,"Battery Voltage","V","",0],[19,"Analog Spare Raw 1","","ADCRaw",0],[20,"Analog Spare 1"],[21,"Analog Spare Raw 2","","ADCRaw",0],[22,"Analog Spare 2"],[23,"DBW A Pedal Pos Raw 1","","ADCRaw",0],[24,"DBW A Pedal Pos Raw 2","","ADCRaw",0],[25,"DBW A Throttle Pos Raw 1","","ADCRaw",0],[26,"DBW A Throttle Pos Raw 2","","ADCRaw",0],[28,"Oil Temp. Raw","","ADCRaw",0],[29,"Oil Temp."],[30,"Oil Press. Raw","","ADCRaw",0],[31,"Oil Press."],[32,"AE Delta","%/sec","",0],[33,"Idle RPM Error"],[34,"Airflow Est.","g/s","",0],[35,"Fuelfow Est.","L/hr","",0],[36,"Fuel Press. Raw","","ADCRaw",0],[37,"Fuel Press."],[40,"CAM A Sync Status","","",{"0":"Not Sync'd","1":"Sync'd","2":"Not Used"}],[41,"CAM B Sync Status","","",{"0":"Not Sync'd","1":"Sync'd","2":"Not Used"}],[42,"CAM C Sync Status","","",{"0":"Not Sync'd","1":"Sync'd","2":"Not Used"}],[43,"CAM D Sync Status","","",{"0":"Not Sync'd","1":"Sync'd","2":"Not Used"}],[50,"Water Injection Status","","",{"0":"Off","1":"On"}],[512,"Ign. Dwell Base Out","ms","",0],[530,"Ign. Adv. Base Out.","°","",0],[531,"Ign. Adv. Add. Base Out.","°","",0],[532,"Ign. Adv. Knock Add"],[533,"Ign. Adv. CLT Add"],[534,"Ign. Adv. IAT Add"],[535,"Ign. Adv. Sec. Load Trim","","TrimModPercent",0],[536,"Ign. Adv. Limiter Add"],[537,"Ign. Adv. ALS Add"],[538,"Ign. Adv. AC Add","°","",0],[539,"Ign. Adv. Spark Scatter Add","°","",0],[540,"Ign. Adv. Trailing Spark Delay","°","",0],[541,"Ign. Adv. LC Add","°","",0],[551,"Inj. Pri. Start Angle","°","",0],[552,"Sec. Inj. Start Angle","°","",0],[570,"Sec. Inj. Dead Time","ms","",0],[571,"Sec. Inj. Perc","%","",0],[572,"Sec. Inj. Duty","%","",0],[573,"Sec. Inj. PW","ms","",0],[581,"Inj. Target AFR"],[582,"Inj. Base VE Out.","%","",0],[583,"Inj. Add Base VE Out.","%","",0],[584,"Inj. AE VE Added","%","",0],[585,"Inj. VE Total","%","",0],[586,"Inj. Base PW","ms","",0],[587,"Inj. CLT Trim","","TrimModPercent",0],[588,"Inj. IAT Trim","","TrimModPercent",0],[589,"Inj. Idle Trim","","TrimModPercent",0],[590,"Inj. Sec. Load Trim","","TrimModPercent",0],[591,"Inj. Knock Trim","","TrimModPercent",0],[592,"Inj. Cranking Trim","","TrimModPercent",0],[593,"Inj. ASE Trim","","TrimModPercent",0],[594,"Inj. Limiter Trim","","TrimModPercent",0],[595,"Inj. Lambda Trim","","TrimModPercent",0],[596,"Inj. Overrun Trim","","TrimModPercent",0],[597,"Inj. Dead Time","ms","",0],[598,"Inj. INT IAT Trim","","TrimModPercent",0],[599,"Inj. AC Trim","","TrimModPercent",0],[580,"Inj. LC Trim","","TrimModPercent",0],[600,"Start. Inj. Crank Trim","","TrimModPercent",0],[601,"Start. Inj. ASE Trim","","TrimModPercent",0],[602,"Start. Inj. ASE Decay Time","s","",0],[603,"Start. Inj. ASE Decay Time Left","s","",0],[604,"Start. Inj. Priming Pulse","ms","",0],[620,"AE Raw Trim"],[621,"AE RPM Clamp Trim"],[622,"AE VE Trim"],[623,"AE Captured Delta"],[624,"AE CLT Trim"],[625,"AE MAP Delta"],[626,"AE TPS Delta"],[630,"Lim. Table RPM"],[631,"Lim. Hard RPM Curr."],[632,"Lim. Ign. Cut Perc.","","Percent",0],[633,"Lim. Inj. Cut Perc.","","Percent",0],[635,"Pri. Fan Status","","",{"0":"Off","1":"Timer Delay","2":"On"}],[636,"Sec. Fan Status","","",{"0":"Off","1":"Timer Delay","2":"On"}],[650,"Idle Ign. Adv. Spark Scatter","°","",0],[651,"Idle OL Duty","%","",0],[652,"Idle Target RPM"],[653,"Idle Status","","",{"0":"Inactive - Eng Stopped","1":"Idle - Cranking","2":"Idle - CL-Delay","3":"Idle - Hi Hold","4":"Idle - Hi Taper","5":"Idle - Normal","6":"Outside Idle Zone","7":"Idle - Manual Duty"}],[654,"Idle PWM Duty","%","",0],[655,"Idle P Comp."],[656,"Idle I Comp."],[657,"Idle D Comp."],[658,"Idle Target RPM Err."],[659,"Idle Batt. V Duty Trim","","TrimModPercent",0],[660,"Extra Idle Load SW Status","","",{"0":"Off","1":"On"}],[661,"Idle Stepper Pos."],[700,"Knock Acc. Lvl. Raw"],[701,"Knock CLT Scaling"],[702,"Knock Acc. Lvl."],[703,"Knock Lvl. Rel."],[704,"Knock Reading Raw"],[705,"Knock Status","","",{"0":"Disabled","1":"No Knock","2":"Outside RPM","3":"Max Retard Ign.","4":"Retarding Ign.","5":"Advancing Ign.","6":"DSP Error"}],[706,"Knock Cyl 1 Window Start"],[707,"Knock Reading Peak"],[708,"Knock Events Count"],[709,"Knock Cyl 1 Peak"],[710,"Knock Cyl 2 Peak"],[711,"Knock Cyl 3 Peak"],[712,"Knock Cyl 4 Peak"],[713,"Knock Cyl 5 Peak"],[714,"Knock Cyl 6 Peak"],[715,"Knock Cyl 7 Peak"],[716,"Knock Cyl 8 Peak"],[717,"Knock Cyl 1 Ev. Cnt"],[718,"Knock Cyl 2 Ev. Cnt"],[719,"Knock Cyl 3 Ev. Cnt"],[720,"Knock Cyl 4 Ev. Cnt"],[721,"Knock Cyl 5 Ev. Cnt"],[722,"Knock Cyl 6 Ev. Cnt"],[723,"Knock Cyl 7 Ev. Cnt"],[724,"Knock Cyl 8 Ev. Cnt"],[750,"Boost OL Duty","%","",0],[751,"Boost Target MAP"],[752,"Boost CL Init Duty","%","",0],[753,"Boost Status","","",{"0":"Inactive","1":"Active","2":"Inactive - Overboost"}],[754,"Boost Final Duty","%","",0],[755,"Boost P Comp."],[756,"Boost I Comp."],[757,"Boost D Comp."],[758,"Boost Target MAP Err."],[759,"Boost Target Gear Limit"],[800,"Alt. Ctrl. Status","","",{"0":"Inactive","1":"Pre-Charge Mode","2":"Charge Mode","3":"Run Mode","4":"Overvoltage"}],[801,"Alt. Ctrl. Duty","%","",0],[802,"Alt. P Comp."],[803,"Alt. I Comp."],[820,"Ethanol Content","%","",0],[821,"Fuel Temperature"],[822,"Flex Fuel - Base Comp.","%","",0],[823,"Flex Fuel - Flex Comp.","%","",0],[830,"Main - Base VE","%","",0],[831,"Main - Target AFR"],[832,"Main - Base Ign. Adv","°","",0],[833,"Main - Boost OL Duty","%","",0],[834,"Main - Boost CL Target MAP"],[835,"Main - Primming Pulse","ms","",0],[836,"Main - Cranking Trim","","TrimModPercent",0],[837,"Main - Idle OL Duty","%","",0],[838,"Main - ASE Trim","","TrimModPercent",0],[840,"Flex - Base VE","%","",0],[841,"Flex - Target AFR"],[842,"Flex - Base Ign. Adv","°","",0],[843,"Flex - Boost OL Duty","%","",0],[844,"Flex - Boost CL Target MAP"],[845,"Flex - Primming Pulse","ms","",0],[846,"Flex - Cranking Trim","","TrimModPercent",0],[847,"Flex - Idle OL Duty","%","",0],[848,"Flex - ASE Trim","","TrimModPercent",0],[900,"Lambda Ext. AFR"],[901,"Lambda AFR Err. 1"],[909,"Lambda AFR Err. 2"],[902,"Lambda WB LTT Table Trim","","TrimModPercent",0],[910,"Lambda WB LTT RT Trim","","TrimModPercent",0],[903,"Lambda Status","","",{"0":"Disabled","1":"Eng Stopped","2":"Warmup","3":"Out of bounds - TPS","4":"Out of bounds - CLT","5":"Out of bounds - RPM","6":"Out of bounds - MAP","7":"Out of bounds - Delta","8":"Out of bounds - AE Active","9":"Out of bounds - ASE Active","10":"Out of bounds - AC Mult Active","11":"NB - Wrong AFR","12":"NB - Sensor Error","13":"NB - Stoich","14":"NB - Trimming","15":"WB - Sensor Error","16":"WB - RT Trimming","17":"WB - LTT Trimming"}],[904,"Lambda LTT Status","","",{"0":"Inactive","1":"Active","2":"Passive - Table Only"}],[905,"Lambda LTT Conf. Lvl."],[906,"Lambda LTT Store Tmr.","s","",0],[907,"Lambda Curr AFR 1"],[908,"Lambda Curr AFR 2"],[911,"DBW Friction Comp."],[912,"DBW Spring Comp."],[913,"AE TPS Equiv. Load In"],[914,"AE TPS Equiv. Load Out"],[915,"DBW A Status","","",{"0":"Off","1":"Manual Duty","2":"Closed Loop","3":"Failsafe"}],[916,"DBW A Sens. Status","","",{"0":"OK","1":"Pedal Pos. Fail","2":"Throttle Plate Pos. Fail"}],[917,"DBW A Calc. Pedal Pos.","%","",0],[918,"DBW A PWM Duty","%","",0],[919,"DBW A P Comp."],[920,"DBW A I Comp"],[921,"DBW A D Comp"],[922,"DBW A Target TPPS Err.","%","",0],[923,"DBW A Target TPPS","%","",0],[924,"DBW A Throttle Pos. 1","%","",0],[925,"DBW A Throttle Pos. 2","%","",0],[926,"DBW A Pedal Pos. 1","%","",0],[927,"DBW A Pedal Pos. 2","%","",0],[928,"DBW A Pedal Pos. Final","%","",0],[929,"DBW Duty Batt. Trim","","TrimModPercent",0],[930,"AC Status","","",{"0":"Inactive","1":"Ramp Up Idle","2":"Inactive - TPS/CLT","3":"Active"}],[940,"VSS Speed"],[941,"VSS Gear"],[942,"VSS Calc. Speed"],[950,"Overrun Status","","",{"0":"Inactive","1":"Init delay","2":"Cutting","3":"Overrun - Hold","4":"Returning","5":"Fuel Add"}],[960,"VICS Status","","",{"0":"Off","1":"On"}],[965,"EVAP Status","","",{"0":"Off","1":"On"}],[970,"Inj. Cyl. Trim 1","","TrimModPercent",0],[971,"Inj. Cyl. Trim 2","","TrimModPercent",0],[972,"Inj. Cyl. Trim 3","","TrimModPercent",0],[973,"Inj. Cyl. Trim 4","","TrimModPercent",0],[974,"Inj. Cyl. Trim 5","","TrimModPercent",0],[975,"Inj. Cyl. Trim 6","","TrimModPercent",0],[976,"Inj. Cyl. Trim 7","","TrimModPercent",0],[977,"Inj. Cyl. Trim 8","","TrimModPercent",0],[980,"Launch Ctrl. Status","","",{"0":"Off","1":"Arming","2":"Limiting"}],[981,"ALS Status","","",{"0":"Off","1":"On"}],[982,"Clutch SW Status","","",{"0":"Off","1":"On"}],[983,"Launch Ctrl. Table Inj. Trim"],[984,"Launch Ctrl. Table Ign. Add","°","",0],[985,"Launch Ctrl. RPM Limit"],[990,"VVT A Status","","",{"0":"Inactive","1":"Active"}],[991,"VVT A Duty"],[992,"VVT A Cam Curr. Adv.","°","",0],[993,"VVT A Cam Target Adv.","°","",0],[994,"VVT A P Comp."],[995,"VVT A I Comp."],[1049,"VVT B Status","","",{"0":"Inactive","1":"Active"}],[1050,"VVT B Duty"],[1051,"VVT B Cam Curr. Adv.","°","",0],[1052,"VVT B Cam Target Adv.","°","",0],[1053,"VVT B P Comp."],[1054,"VVT B I Comp."],[1055,"VVT Table 1 Target Adv.","°","",0],[1056,"VVT Table 2 Target Adv.","°","",0],[1000,"Sel. Map Boost","","",{"1":"Primary(1)","2":"Secondary(2)"}],[1001,"Sel. Map Ign.","","",{"1":"Primary(1)","2":"Secondary(2)"}],[1002,"Sel. Map Inj.","","",{"1":"Primary(1)","2":"Secondary(2)"}],[1003,"Sw. Boost OL Duty 1","%","",0],[1004,"Sw. Boost  OL Duty 2","%","",0],[1005,"Sw. Boost  CL Target 1"],[1006,"Sw. Boost  CL Target 2"],[1007,"Sw. Ign. Adv. Base 1"],[1008,"Sw. Ign. Adv. Base 2"],[1009,"Sw. Inj. VE Base 1","%","",0],[1010,"Sw. Inj. VE Base 2","%","",0],[1015,"DL Status","","",{"0":"Not init/Error","1":"Idle","2":"Logging","3":"Error - Card","4":"Error - Other","5":"Card not formatted","6":"Formatting. This can take several minutes.","7":"Format Done. Please cycle power to the ECU."}],[1016,"DL - Seconds left in log","s","",0],[1017,"DL - Switch status","","",{"0":"Off","1":"On"}],[1018,"DL - Entries In Log","s","",0],[1024,"Ign. Adv. Final","°","",0],[1025,"Ign. Dwell Final","ms","",0],[1026,"Inj. Angle Final","°","",0],[1027,"Inj. Pri. PW Final","ms","",0],[2000,"Crank IRQs"],[2001,"Cam A IRQs"],[2008,"Cam B IRQs"],[2002,"Debug 1"],[2003,"Debug 2"],[2004,"Debug 3"],[2005,"Debug 4"],[2006,"Inj. Max Duty Cnt."],[2007,"Trigger - Filtered IRQs"],[2020,"CAN Status","","",{"0":"Inactive","1":"Active"}],[2021,"CAN TXd Count"],[2022,"CAN RXd Count"],[2023,"CAN CLT Duty"],[2050,"Btn 1 Raw","","ADCRaw",0],[2051,"Btn 1 Val","","",{"0":"Off","1":"On"}],[2052,"Btn 2 Raw","","ADCRaw",0],[2053,"Btn 2 Val","","",{"0":"Off","1":"On"}],[2054,"Btn 3 Raw","","ADCRaw",0],[2055,"Btn 3 Val","","",{"0":"Off","1":"On"}],[2080,"GPT 3D 1 Inp. Link 1"],[2081,"GPT 3D 1 Inp. Link 2"],[2082,"GPT 3D 2 Inp. Link 1"],[2083,"GPT 3D 2 Inp. Link 2"],[2084,"GPT 3D 3 Inp. Link 1"],[2085,"GPT 3D 3 Inp. Link 2"],[2086,"GPT 2D 1 Inp. Link"],[2087,"GPT 2D 2 Inp. Link"],[2088,"GPT 2D 3 Inp. Link"],[2089,"GPT 3D 1 Out Link"],[2090,"GPT 3D 2 Out Link"],[2091,"GPT 3D 3 Out Link"],[2092,"GPT 2D 1 Out Link"],[2093,"GPT 2D 2 Out Link"],[2094,"GPT 2D 3 Out Link"],[2095,"Inj. PW GPT Trim"],[2096,"Lambda Target AFR GPT Trim"],[2097,"Ign. Adv. GPT Add"],[2098,"Boost CL GPT Trim"],[2099,"GPT Dash Chan 1"],[2100,"Lim. GPT RPM"],[2101,"Idle GPT PWM Add.","%","",0],[2105,"GPT PWM 1 Duty"],[2106,"GPT PWM 2 Duty"],[2107,"GPT PWM 3 Duty"],[2108,"GPT PWM 4 Duty"],[2109,"GPT PWM 5 Duty"],[2110,"GPT PWM 6 Duty"],[2115,"GPT Data Out 1"],[2116,"GPT Data Out 2"],[2150,"Int. WB Status","","",{"0":"Eng. Off","1":"Water Cond. Delay","2":"Warm-Up","3":"Running","4":"Error - Sensor/Heater/IC"}],[2151,"Int. WB Heater Status","","",{"0":"Err - GND Short Circuit","1":"Err - Open Circuit","2":"Err - Batt. Short Circuit","3":"OK"}],[2152,"Int. WB Sensor Status","","",{"0":"Err - GND Short Circuit","1":"Err - Low Batt.","2":"Err - Bat Short Circuit","3":"OK"}],[2153,"Int. WB Target UR Raw"],[2154,"Int. WB UR Raw"],[2155,"Int. WB HTR Drive","mV","",0],[2156,"Int. WB UA Raw"],[2157,"Int. WB HTR P Comp."],[2158,"Int. WB HTR I Comp."],[2159,"Int. WB HTR D Comp."],[2160,"Int. WB Lambda"],[2161,"Int. WB AFR"],[2180,"Oil Pump FB Raw","","ADCRaw",0],[2181,"Oil Pump FB Perc","%","",0],[2182,"Oil Pump Pos Cnt."],[2183,"Oil Pump Req Pos","%","",0],[2190,"CLT Out Delay","ms","",0],[2220,"RTC Status","","",{"0":"Err - Not Init","1":"Running"}],[2221,"RTC Day"],[2222,"RTC Month"],[2223,"RTC Year"],[2224,"RTC Hour"],[2225,"RTC Minutes"],[2226,"RTC Seconds"],[2230,"EGT 1 Status","","",{"0":"Disabled","1":"Comms. Error","2":"Thermocouple Not Connected","3":"OK"}],[2232,"EG Temp 1"],[2240,"Master Relay Status","","",{"0":"Inactive","1":"Active"}],[2260,"EPS: Generic Status","","",{"0":"Disabled","1":"Overridden","2":"No Events","3":"Events Active"}],[2261,"EPS: Override SW Status","","",{"0":"Off","1":"On"}],[2270,"EPS Oil Temp Status","","",{"0":"Disabled","1":"Engine Off","2":"Eng. Start Delay","3":"Trigger Delay","4":"Triggered","5":"Not Triggered"}],[2271,"EPS Oil Press Status","","",{"0":"Disabled","1":"Engine Off","2":"Eng. Start Delay","3":"Trigger Delay","4":"Triggered","5":"Not Triggered"}],[2272,"EPS Oil Press. Limit"],[2275,"EPS Fuel Press Status","","",{"0":"Disabled","1":"Engine Off","2":"Trigger Delay","3":"Triggered","4":"Not Triggered"}],[2280,"EPS EGT Status","","",{"0":"Disabled","1":"Engine Off","2":"Trigger Delay","3":"Triggered","4":"Not Triggered"}],[2285,"EPS Lambda Status","","",{"0":"Disabled","1":"Outside Conditions","2":"Trigger Delay","3":"Triggered","4":"Not Triggered"}],[2290,"GS: Load Cell Ana Raw","","ADCRaw",0],[2291,"Load Cell Ana","V","",0],[2292,"GS Status","","",{"0":"Off","1":"Arming","2":"Introd. Cut","3":"Cutting","4":"Re-add"}],[2293,"GS SW Status","","",{"0":"Off","1":"On","2":"Down","3":"Up"}],[2294,"GS Inj Trim","","TrimModPercent",0],[2295,"GS Ign. Add","°","",0],[2296,"GS Cut Perc.","%","",0],[2297,"GS Cut Dur","ms","",0],[2298,"GS Re-Add Dur","ms","",0],[2299,"GS Table Inj Trim","","TrimModPercent",0],[2300,"GS Table Ign. Add","°","",0],[3000,"Dummy","","ADCRaw",0]] };

// ── MEITE definition files (.mefw / .mecal / DEF .xml) ──────────────────────
function mefwToXml(buf){
  const u8 = new Uint8Array(buf);
  if (u8.length < 8 || String.fromCharCode(u8[0], u8[1], u8[2], u8[3]) !== 'MEFW') throw new Error('Not a .mefw file (missing MEFW header)');
  const off = new DataView(buf).getUint32(4, true);
  if (off < 8 || off > u8.length) throw new Error('Bad DEF offset in .mefw');
  return new TextDecoder().decode(u8.subarray(8, off));
}
function parseDefXml(xml){
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('Definition XML could not be parsed');
  const root = doc.documentElement;
  const kid = (el, name) => { for (const c of el.children) if (c.localName === name) return c; return null; };
  const txt = (el, name) => { const c = kid(el, name); return c ? c.textContent.trim() : ''; };
  const num = (el, name) => { const t = txt(el, name); const v = parseFloat(t); return isFinite(v) ? v : null; };
  const arr = (el, name) => { const c = kid(el, name); if (!c) return null;
    const fl = [...c.children].filter(x => x.localName === 'float');
    const parts = fl.length ? fl.map(x => x.textContent) : c.textContent.trim().split(/\s+/).filter(Boolean);
    return parts.length ? parts.map(s => parseFloat(s)) : null; };
  const info = kid(root, 'DeviceDataInformationModel');
  const meta = info ? { product: txt(info, 'ProductName'), model: txt(info, 'ModelName'), version: txt(info, 'Version') } : {};
  const links = new Map();
  const linksEl = kid(root, 'links');
  if (linksEl) for (const e of linksEl.children){ if (e.localName !== 'DataLinkModel') continue;
    const tv = []; const tvs = kid(e, 'TextValues'); if (tvs) for (const t of tvs.children) if (t.localName === 'TextValueModel') tv.push({ v: num(t, 'value'), t: txt(t, 'text') });
    links.set(num(e, 'id'), { id: num(e, 'id'), name: txt(e, 'name'), category: txt(e, 'category'), unit: txt(e, 'measureUnit'), dataType: txt(e, 'DataTypeSet'), text: tv }); }
  const tables = [];
  const tEl = kid(root, 'tables');
  if (tEl) for (const e of tEl.children){ if (e.localName !== 'TableModel') continue;
    tables.push({ id: num(e, 'id'), name: txt(e, 'name'), category: txt(e, 'category'), type: txt(e, 'type') || 'T16x16',
      rows: num(e, 'rows') || 1, cols: num(e, 'cols') || 16, in0: num(e, 'input_0_LinkId'), in1: num(e, 'input_1_LinkId') || 0, out: num(e, 'output_LinkId'),
      in0Name: txt(e, 'input_0_name'), in1Name: txt(e, 'input_1_name'), outName: txt(e, 'output_name'), inc: num(e, 'incVal'),
      x: arr(e, 'input_0'), y: arr(e, 'input_1'), z: arr(e, 'output'), enabled: txt(e, 'enabled') === 'true' }); }
  return { meta, links, tables };
}

// ── Serialized table blob (GetTable/SetTable body) ──────────────────────────
// [type][enabled][rows][cols][row axis rows×f32 if rows>1][col axis cols×f32][out rows*cols×f32]
function parseBlob(blob){
  if (blob.length < 4) throw new Error('table body too short');
  const type = blob[0], enabled = blob[1], rows = blob[2], cols = blob[3];
  const need = 4 + (rows > 1 ? rows*4 : 0) + cols*4 + rows*cols*4;
  if (!rows || !cols || blob.length !== need) throw new Error(`table body is ${blob.length} bytes, expected ${need} for ${rows}×${cols}`);
  const dv = new DataView(blob.buffer, blob.byteOffset, blob.byteLength); let o = 4;
  const y = new Float32Array(rows > 1 ? rows : 1), x = new Float32Array(cols), z = new Float32Array(rows*cols);
  if (rows > 1) for (let i = 0; i < rows; i++, o += 4) y[i] = dv.getFloat32(o, true);
  for (let i = 0; i < cols; i++, o += 4) x[i] = dv.getFloat32(o, true);
  for (let i = 0; i < rows*cols; i++, o += 4) z[i] = dv.getFloat32(o, true);
  return { type, enabled, rows, cols, x, y, z, outOffset: 4 + (rows > 1 ? rows*4 : 0) + cols*4 };
}
function patchBlob(blob, z){
  const p = parseBlob(blob), b = blob.slice(), dv = new DataView(b.buffer);
  if (z.length !== p.rows*p.cols) throw new Error('size mismatch');
  for (let i = 0; i < z.length; i++) dv.setFloat32(p.outOffset + i*4, z[i], true);
  return b;
}
const toHex = b => Array.from(b, v => v.toString(16).padStart(2, '0')).join('');
const fromHex = s => Uint8Array.from(s.match(/../g) || [], h => parseInt(h, 16));


const CH = { RPM:1, MAP:6, TPS:8, LOAD:9, CLT:14, TARGET:581, TRIM:595, OVERRUN:950, WBSTAT:2150, WBHEAT:2151, WBSENS:2152, LAMBDA:2160, AFR:2161, PW:1027, AE:584 };

function textFor(id, v){ const l = Defs.data && Defs.data.links.get(id); if (!l || !l.text.length) return null; const m = l.text.find(t => t.v === v); return m ? m.t : null; }


/* ── Definitions & table registry ───────────────────────────────────────── */
const Defs = { data: null, file: '', source: null, ver: 0 };   // source: 'builtin' | 'file'
// Built-in v62 definition → same shape as parseDefXml() output.
function builtinDefs(){
  const B = BUILTIN_V62, links = new Map();
  for (const [id, name, unit, dts, tv] of B.links)
    links.set(id, { id, name, category: '', unit: unit || '', dataType: dts || '', text: tv ? Object.entries(tv).map(([v, t]) => ({ v: +v, t })) : [] });
  const tables = B.tables.map(([id, name, category, type, rows, cols, in0, in1, out, in0Name, in1Name, outName]) =>
    ({ id, name, category, type, rows, cols, in0, in1, out, in0Name, in1Name, outName, inc: null, x: null, y: null, z: null, enabled: false }));
  return { meta: Object.assign({}, B.meta), links, tables, roles: B.roles, map2: B.map2 };
}
// Strict match: product ME442 V2B PNP and definition version 62 (model GENERIC is a wildcard in MEITE).
function matchesV62(info){
  if (!info) return false;
  const p = (info.product + ' ' + info.model).toUpperCase().replace(/[^A-Z0-9]/g, '');
  const v = String(info.version || '').trim().replace(/^v/i, '');
  return p.includes('ME442') && p.includes('V2B') && p.includes('PNP') && v === '62';
}
const ROLE_LABEL = { ve: 'VE', ign: 'IGN', afr: 'AFR' };
const BOUNDS = { ve: [5, 200], ign: [-10, 50], afr: [9, 20] };
// Table records: id → { id, name, role, def, blob, p (parsed), ecu (Float32Array as read), edit, proposal, propSrc,
//   backup:{t, hex, z}, undo:[], redo:[], ramDirty, xId, yId }
const Tables = new Map();
function ecuKey(){ const i = App.session?.info || UI.lastInfo; return i ? `${i.product}|${i.model}|${i.fw}`.replace(/[^\w|.-]/g, '_') : 'unknown'; }
function guessRole(name){
  if (/Inj\.?\s*Base\s*VE/i.test(name) && !/\b2\b|\(2\)/.test(name)) return 've';
  if (/^Ign\.?\s*Adv\.?\s*\(?Pri\.?\s*1|Ign\.?\s*Adv\.?\s*Base\s*1?$|Ign\.?\s*Adv\.?\s*\(Pri 1\)/i.test(name)) return 'ign';
  if (/Target\s*AFR|Target\s*Lambda|AFR\s*Target/i.test(name)) return 'afr';
  return null;
}
function tableRec(id){
  let t = Tables.get(id);
  if (!t){
    const def = Defs.data?.tables.find(d => d.id === id) || null;
    t = { id, name: def ? def.name : `Table ${id}`, role: null, def, blob: null, p: null, ecu: null, edit: null, proposal: null, propSrc: '',
          backup: null, undo: [], redo: [], ramDirty: false, xId: def?.in0 || CH.RPM, yId: def?.in1 || CH.LOAD };
    Tables.set(id, t);
  }
  return t;
}
function roleTable(role){ for (const t of Tables.values()) if (t.role === role) return t; return null; }
function setRole(t, role){
  if (role) for (const o of Tables.values()) if (o !== t && o.role === role) o.role = null;
  t.role = role || null; t.roleSrc = role ? 'user' : null;
  try { const m = JSON.parse(localStorage.getItem('me442tune.roles.' + ecuKey()) || '{}'); for (const k of Object.keys(m)) if (m[k] === role || +k === t.id) delete m[k]; if (role) m[t.id] = role; localStorage.setItem('me442tune.roles.' + ecuKey(), JSON.stringify(m)); } catch(e){}
}
function loadSavedRoles(){
  try { const m = JSON.parse(localStorage.getItem('me442tune.roles.' + ecuKey()) || '{}'); for (const [id, role] of Object.entries(m)){ for (const o of Tables.values()) if (o.role === role && o.id !== +id) o.role = null; const t = tableRec(+id); t.role = role; t.roleSrc = 'user'; } } catch(e){}
}
function applyDefs(data, file, source){
  Defs.data = data; Defs.file = file; Defs.source = source || 'file'; Defs.ver++;
  // A user-loaded file overrides automatic roles (built-in or guessed); roles the user picked stay.
  if (Defs.source === 'file') for (const t of Tables.values()) if (t.role && t.roleSrc !== 'user'){ t.role = null; t.roleSrc = null; }
  const map2 = new Set(data.map2 || []);
  for (const d of data.tables){
    const t = tableRec(d.id); t.def = d; t.name = d.name; t.xId = d.in0 || CH.RPM; t.yId = d.in1 || CH.LOAD;
    t.map2 = map2.has(d.id) || /\(2\)\s*$|Pri\.?\s*2\)/.test(d.name);
    // A .mecal carries data: allow offline viewing/proposals (writes still need an ECU read).
    if (!t.p && d.z && d.x && d.z.length === d.rows * d.cols){
      t.p = { type: 2, enabled: d.enabled ? 1 : 0, rows: d.rows, cols: d.cols, x: Float32Array.from(d.x), y: Float32Array.from(d.rows > 1 ? (d.y || []) : [0]), z: Float32Array.from(d.z) };
      t.ecu = Float32Array.from(d.z); t.edit = Float32Array.from(d.z); t.fromFile = true;
    }
  }
  for (const role of ['ve', 'ign', 'afr']) if (!roleTable(role)){
    const fixed = data.roles && data.roles[role];
    const c = fixed && data.tables.some(d => d.id === fixed) ? [{ id: fixed }] : data.tables.filter(d => guessRole(d.name) === role && d.rows > 1 && !tableRec(d.id).map2);
    if (c.length){ const t = tableRec(c[0].id); t.role = role; t.roleSrc = Defs.source === 'builtin' ? 'builtin' : 'auto'; }
  }
}

/* ── Reads, backups, writes, verify, burn ───────────────────────────────── */
const safeName = s => s.replace(/[^\p{L}\p{N} ._-]+/gu, ' ').replace(/\s+/g, ' ').trim();

async function readTable(t, opts){
  const s = App.session; if (!s) throw new Error('not connected');
  const blob = await s.getTable(t.id);
  const p = parseBlob(blob);
  const keepEdits = opts && opts.keepEdits && t.edit && t.p && t.edit.length === p.z.length;
  t.blob = blob; t.p = p; t.ecu = Float32Array.from(p.z); t.fromFile = false;
  if (!keepEdits){ t.edit = Float32Array.from(p.z); t.undo = []; t.redo = []; }
  if (!t.backup) makeBackup(t);
  return t;
}
// First read of a table this session: download a JSON backup and keep a copy in localStorage.
function makeBackup(t){
  const b = { t: new Date().toISOString(), ecu: App.session?.info || null, id: t.id, name: t.name, rows: t.p.rows, cols: t.p.cols,
              x: Array.from(t.p.x), y: Array.from(t.p.y), z: Array.from(t.ecu), hex: toHex(t.blob) };
  t.backup = b;
  try {
    const k = `me442tune.backup.${ecuKey()}.${t.id}`;
    const list = JSON.parse(localStorage.getItem(k) || '[]'); list.unshift(b); localStorage.setItem(k, JSON.stringify(list.slice(0, 5)));
    t.backupStored = true;
  } catch(e){ t.backupStored = false; logAct('Could not keep the backup in browser storage: ' + e.message, 'w'); }
  t.backupFile = false; saveBackupFile(t, false);
}
function boundsFor(t){ return BOUNDS[t.role] || null; }
function checkBounds(t, z){
  const b = boundsFor(t); if (!b) return null;
  for (let i = 0; i < z.length; i++) if (!isFinite(z[i]) || z[i] < b[0] || z[i] > b[1]) return `cell ${Math.floor(i / t.p.cols) + 1},${i % t.p.cols + 1} = ${z[i]} is outside ${b[0]}…${b[1]}`;
  return null;
}
// Write z to ECU RAM via SetTable (patched blob), then read back and compare. Mismatch → disarm.
async function writeTable(t, z, why){
  const s = App.session;
  if (!s) throw new Error('not connected');
  if (!TX.armed) throw new Error('writes are locked');
  if (!t.blob) throw new Error('read this table from the ECU first');
  if (!t.backup) throw new Error('no backup yet');
  const bad = checkBounds(t, z); if (bad) throw new Error('refused: ' + bad);
  const zf = Float32Array.from(z);
  const blob = patchBlob(t.blob, zf);
  await s.setTable(t.id, blob);
  const back = await s.getTable(t.id);
  const p = parseBlob(back);
  let mism = -1;
  for (let i = 0; i < zf.length; i++) if (p.z[i] !== zf[i]){ mism = i; break; }
  const axesSame = p.rows === t.p.rows && p.cols === t.p.cols && p.x.every((v, i) => v === t.p.x[i]) && p.y.every((v, i) => v === t.p.y[i]);
  if (mism >= 0 || !axesSame){
    disarm('read-back mismatch');
    t.blob = back; t.p = p; t.ecu = Float32Array.from(p.z);
    const msg = mism >= 0 ? `cell ${Math.floor(mism / t.p.cols) + 1},${mism % t.p.cols + 1}: wrote ${zf[mism]}, ECU has ${p.z[mism]}` : 'axes changed';
    logAct(`VERIFY FAILED on "${t.name}" (${msg}). Writes disarmed.`, 'e');
    throw new Error('Read-back verify failed — ' + msg + '. Writes disarmed.');
  }
  t.blob = back; t.p = p; t.ecu = Float32Array.from(p.z); t.ramDirty = true;
  logAct(`Wrote "${t.name}" to ECU RAM and verified${why ? ' (' + why + ')' : ''}.`, 'o');
  UI.refreshBurn();
}
async function burnTables(list){
  const s = App.session; if (!s) throw new Error('not connected');
  TX.burning = true;
  try {
    for (const t of list){ await s.storeTable(t.id); t.ramDirty = false; logAct(`Burned "${t.name}" to flash (StoreInNVM).`, 'o'); }
  } finally { TX.burning = false; }
  for (const t of list){ try { const back = await s.getTable(t.id); const p = parseBlob(back); if (!p.z.every((v, i) => v === t.ecu[i])) logAct(`After burn, "${t.name}" reads back different values!`, 'e'); } catch(e){} }
  UI.refreshBurn();
}
function arm(){ TX.armed = true; UI.refreshArm(); logAct('Writes ARMED.', 'w'); }
function disarm(reason){ if (!TX.armed) return; TX.armed = false; TX.burning = false; UI.refreshArm(); logAct('Writes disarmed' + (reason ? ' (' + reason + ')' : '') + '.', 'w'); if (AT.running && AT.mode === 'live' && AT.writing) AT.writing = false; }

/* ═══════════════════════════════════════════════════════════════════════════
   VE autotune engine (shared by Live and From-log modes) + ignition proposals
   ═══════════════════════════════════════════════════════════════════════════ */
const AT_DEFAULTS = {
  cltMin: 70, lamMin: 0.65, lamMax: 1.30, tpsRate: 15, mapRate: 30, rpmRate: 1500, aeMax: 0.5,
  delayBase: 100, delayCycles: 2, minWeight: 12, batchSec: 5,
  stepClamp: 3, sessionClamp: 20, smooth: 0.25, boost: false, boostLoad: 100,
  useTrim: true, settle: 1.0, leanMargin: 1.0, leanMap: 120, leanTime: 0.3,
  outlier: 5, deadband: 0.4, memory: 180,
};
const AT_FIELDS = [
  ['cltMin', 'Min coolant (°C)', 1], ['lamMin', 'Lambda window min', 0.01], ['lamMax', 'Lambda window max', 0.01],
  ['tpsRate', 'Max TPS change (%/s)', 1], ['mapRate', 'Max MAP change (kPa/s)', 1], ['rpmRate', 'Max RPM change (rpm/s)', 50],
  ['aeMax', 'Max accel-enrich VE added', 0.1],
  ['delayBase', 'Sensor delay base (ms)', 10], ['delayCycles', '+ engine cycles of delay', 0.5],
  ['minWeight', 'Min samples per cell', 1], ['batchSec', 'Batch interval (s)', 1],
  ['stepClamp', 'Max change per batch (%)', 0.5], ['sessionClamp', 'Max change per session (%)', 1],
  ['deadband', 'Ignore corrections below (%)', 0.1], ['outlier', 'Outlier threshold (%)', 0.5], ['memory', 'Live memory (s)', 10],
  ['smooth', 'Neighbour smoothing (0–1)', 0.05], ['boostLoad', 'Boost cells above load', 5], ['boost', 'Allow boost cells', 'bool'],
  ['useTrim', 'Absorb closed-loop trim', 'bool'], ['settle', 'Settle after a write (s)', 0.1],
  ['leanMargin', 'Safety: lean margin (AFR)', 0.1], ['leanMap', 'Safety: above MAP (kPa)', 5], ['leanTime', 'Safety: for (s)', 0.05],
];

// Position of v on an axis: lower index, upper index, fraction (clamped at the ends).
function axisPos(ax, v){
  const n = ax.length;
  if (n < 2 || !(v > ax[0])) return { i0: 0, i1: 0, f: 0 };
  if (v >= ax[n-1]) return { i0: n-1, i1: n-1, f: 0 };
  let i = 0; while (i < n - 2 && v >= ax[i+1]) i++;
  const d = ax[i+1] - ax[i];
  return { i0: i, i1: i + 1, f: d > 0 ? (v - ax[i]) / d : 0 };
}
function trimMul(v){
  if (!isFinite(v)) return 1;
  const dts = Defs.data && Defs.data.links.get(CH.TRIM)?.dataType;
  if (dts === 'TrimModPercent') return v > 0.3 && v < 3 ? v : 1;          // definition says: multiplier (1.06 = +6 %)
  return Math.abs(v) > 0.3 && Math.abs(v) < 3 ? v : 1 + v / 100;
}

/* VE autotune, v3.
   Each accepted sample says: "at this (rpm, load) the fuel was off by corr = measured AFR / target × trim".
   The ECU interpolates VE bilinearly between the four surrounding cells, so the sample constrains a
   *blend* of those cells. Instead of smearing the sample's correction onto each cell (which flattens
   gradients and biases cells between operating points), the tuner fits one log-correction per cell by
   regularised weighted least squares:

       minimise  Σ_samples w·(ln corr − Σ φ_i·x_i)²  +  λ·Σ_neighbours (x_i − x_j)²  +  μ·Σ x_i²

   φ are the ECU's own bilinear weights, λ (from "Neighbour smoothing") keeps the surface smooth and lets
   lightly-visited cells lean on their neighbours, μ is a weak pull towards "no change". The normal
   equations are banded (each cell only couples to its 8 neighbours) and solved with preconditioned
   conjugate gradients, which is a fraction of a millisecond for a 16×16 table.
   Other improvements over v2:
   - Samples are weighted by how steady the engine was, and down-weighted (Huber) or rejected when they
     disagree strongly with what the cell has seen so far, so a single misfire / WB glitch can't drag a cell.
   - RPM rate and accel-enrichment filters (AE fuel isn't in the VE table and used to leak into it).
   - Live mode keeps a session-long system that is re-referenced after every write (the applied change is
     subtracted from what the data asks for), so short repeated visits to a cell add up instead of being
     thrown away every batch; old data fades out with the "Live memory" time constant.
   - A deadband stops the tuner from chasing sub-noise corrections (fewer pointless writes). */
class VeTuner {
  constructor(table, S){
    this.t = table; this.S = Object.assign({}, S);
    const p = table.p, R = p.rows, C = p.cols, N = R * C; this.R = R; this.C = C; this.N = N;
    this.tw = new Float64Array(N); this.tlw = new Float64Array(N);      // per-cell simple means (outlier reference, minimum-data test)
    this.cov = new Float64Array(N);                                     // coverage (total weight, never decays)
    this.A = new Float64Array(N * 9); this.b = new Float64Array(N);     // normal equations, banded: A[k*9 + (dr+1)*3 + (dc+1)]
    this.baseline = Float32Array.from(table.ecu || table.edit);         // table when the session started (session clamp)
    this.ref = Float32Array.from(this.baseline);                        // table the accumulated data is referenced to
    this.hist = []; this.leanT = 0; this.settleUntil = 0; this.lastBatch = 0;
    this.stats = { samples: 0, used: 0, batches: 0, cellsChanged: 0, downweighted: 0, rej: {} };
    this.lastT = 0; this._sol = null; this._solVer = -1; this.ver = 0;
    // neighbour lists for the smoothness term
    this.nb = []; for (let k = 0; k < N; k++){ const r = (k / C) | 0, c = k % C, l = []; if (r > 0) l.push(k - C); if (r < R - 1) l.push(k + C); if (c > 0) l.push(k - 1); if (c < C - 1) l.push(k + 1); this.nb.push(l); }
  }
  reject(why){ this.stats.rej[why] = (this.stats.rej[why] || 0) + 1; return why; }
  // s: {t, rpm, x, y, map, tps, afr, tgt, trim, clt, wb, ovr, pw, ae}
  feed(s){
    const S = this.S;
    this.stats.samples++;
    const dt = this.lastT ? Math.min(0.5, s.t - this.lastT) : 0; this.lastT = s.t;
    this.hist.push(s);
    while (this.hist.length > 2 && this.hist[0].t < s.t - 6) this.hist.shift();
    // Safety: lean under boost
    let safety = false;
    if (s.map > S.leanMap && s.afr > s.tgt + S.leanMargin && s.wb !== false){ this.leanT += dt; if (this.leanT > S.leanTime) safety = true; }
    else this.leanT = 0;
    if (safety) return 'SAFETY';
    if (s.wb === false) return this.reject('wideband not ready');
    const lam = s.afr / 14.7;
    if (!(lam >= S.lamMin && lam <= S.lamMax)) return this.reject('lambda outside window');
    if (!(s.tgt > 5)) return this.reject('no target');
    // transport delay: match this AFR reading to where the engine was a moment ago
    const delay = S.delayBase / 1000 + (s.rpm > 300 ? S.delayCycles * 120 / s.rpm : 0.3);
    const h = this.at(s.t - delay); if (!h) return this.reject('warming up');
    if (h.t < this.settleUntil) return this.reject('settling after write');
    if (!(h.clt >= S.cltMin)) return this.reject('engine cold');
    if (h.ovr || h.pw === 0) return this.reject('overrun / fuel cut');
    if (isFinite(h.ae) && Math.abs(h.ae) > S.aeMax) return this.reject('accel enrichment');
    const sh = this.steady(h), ss = this.steady(s);
    if (sh < 0 || ss < 0) return this.reject('transient');
    if (h.y > S.boostLoad && !S.boost) return this.reject('boost cells disabled');
    let corr = s.afr / h.tgt;
    if (S.useTrim) corr *= trimMul(h.trim);
    if (!(corr > 0.6 && corr < 1.6)) return this.reject('correction implausible');
    const p = this.t.p, ax = axisPos(p.x, h.x), ay = p.rows > 1 ? axisPos(p.y, h.y) : { i0: 0, i1: 0, f: 0 };
    const lc = Math.log(corr), C = p.cols;
    const ks = [ay.i0 * C + ax.i0, ay.i0 * C + ax.i1, ay.i1 * C + ax.i0, ay.i1 * C + ax.i1];
    const ph = [(1-ax.f)*(1-ay.f), ax.f*(1-ay.f), (1-ax.f)*ay.f, ax.f*ay.f];
    // steadier samples count more (1.0 when perfectly steady, 0.4 right at the rate limits)
    let w = 1 - 0.6 * Math.max(sh, ss);
    // robust: compare with what these cells have said so far (needs some history first)
    let pw = 0, pm = 0; for (let a = 0; a < 4; a++){ const k = ks[a]; if (ph[a] > 1e-6 && this.tw[k] >= 4){ pw += ph[a]; pm += ph[a] * this.tlw[k] / this.tw[k]; } }
    if (pw > 0.5){ const r = Math.abs(lc - pm / pw), thr = Math.max(0.005, S.outlier / 100);
      if (r > 4 * thr) return this.reject('outlier');
      if (r > thr){ w *= thr / r; this.stats.downweighted++; } }
    const A = this.A, b = this.b;
    for (let a = 0; a < 4; a++){
      const ka = ks[a], wa = ph[a] * w; if (ph[a] <= 1e-6) continue;
      this.tw[ka] += wa; this.tlw[ka] += wa * lc; this.cov[ka] += ph[a]; b[ka] += wa * lc;
      const ra = (ka / C) | 0, ca = ka % C;
      for (let q = 0; q < 4; q++){ if (ph[q] <= 1e-6) continue; const kb = ks[q], dr = ((kb / C) | 0) - ra, dc = kb % C - ca; A[ka * 9 + (dr + 1) * 3 + dc + 1] += wa * ph[q]; }
    }
    this.ver++; this.stats.used++;
    return null;
  }
  at(t){ const H = this.hist; for (let i = H.length - 1; i >= 0; i--) if (H[i].t <= t) return H[i]; return null; }
  // -1 = transient; otherwise 0..1, how close the engine was to the rate limits over the last 0.3 s.
  steady(s){
    const H = this.hist; let o = null;
    for (let i = H.length - 1; i >= 0; i--) if (H[i].t <= s.t - 0.3){ o = H[i]; break; }
    if (!o) return -1;
    const dt = s.t - o.t; if (dt <= 0) return -1;
    const S = this.S, a = Math.abs(s.tps - o.tps) / dt / S.tpsRate, b = Math.abs(s.map - o.map) / dt / S.mapRate,
          c = isFinite(s.rpm) && isFinite(o.rpm) && S.rpmRate > 0 ? Math.abs(s.rpm - o.rpm) / dt / S.rpmRate : 0;
    const m = Math.max(a || 0, b || 0, c || 0);
    return m > 1 ? -1 : m;
  }
  // Solve the regularised system: log-correction per cell, relative to this.ref. Cached until new data.
  solve(){
    if (this._sol && this._solVer === this.ver) return this._sol;
    const N = this.N, A = this.A, C = this.C, nb = this.nb, lam = Math.max(0, this.S.smooth) * 20, mu = 0.5;
    const mv = (x, y) => { for (let k = 0; k < N; k++){ const r = (k / C) | 0, c = k % C; let s = mu * x[k];
        for (let dr = -1; dr <= 1; dr++){ const rr = r + dr; if (rr < 0 || rr >= this.R) continue;
          for (let dc = -1; dc <= 1; dc++){ const cc = c + dc; if (cc < 0 || cc >= C) continue; const a = A[k * 9 + (dr + 1) * 3 + dc + 1]; if (a) s += a * x[rr * C + cc]; } }
        if (lam){ const l = nb[k]; for (let j = 0; j < l.length; j++) s += lam * (x[k] - x[l[j]]); }
        y[k] = s; } };
    const D = new Float64Array(N); for (let k = 0; k < N; k++) D[k] = A[k * 9 + 4] + mu + lam * nb[k].length;
    const x = new Float64Array(N), r = Float64Array.from(this.b), z = new Float64Array(N), p = new Float64Array(N), q = new Float64Array(N);
    for (let k = 0; k < N; k++) z[k] = r[k] / D[k];
    p.set(z); let rz = 0; for (let k = 0; k < N; k++) rz += r[k] * z[k];
    const b2 = this.b.reduce((a, v) => a + v * v, 0) || 1;
    for (let it = 0; it < 200; it++){
      mv(p, q); let pq = 0; for (let k = 0; k < N; k++) pq += p[k] * q[k]; if (!(pq > 0)) break;
      const al = rz / pq; let rr = 0;
      for (let k = 0; k < N; k++){ x[k] += al * p[k]; r[k] -= al * q[k]; rr += r[k] * r[k]; }
      if (rr < 1e-14 * b2) break;
      for (let k = 0; k < N; k++) z[k] = r[k] / D[k];
      let rz2 = 0; for (let k = 0; k < N; k++) rz2 += r[k] * z[k]; const be = rz2 / rz; rz = rz2;
      for (let k = 0; k < N; k++) p[k] = z[k] + be * p[k];
    }
    this._sol = x; this._solVer = this.ver; return x;
  }
  // Correction multiplier per cell relative to this.ref (NaN where the cell hasn't seen enough data).
  field(){
    const x = this.solve(), f = new Float64Array(this.N).fill(NaN), mw = this.S.minWeight;
    for (let k = 0; k < this.N; k++) if (this.tw[k] >= mw) f[k] = Math.exp(x[k]);
    return f;
  }
  clampCell(k, v){
    const S = this.S, b = BOUNDS.ve, lo = this.baseline[k] * (1 - S.sessionClamp / 100), hi = this.baseline[k] * (1 + S.sessionClamp / 100);
    return Math.round(Math.max(b[0], Math.min(b[1], Math.max(lo, Math.min(hi, v)))) * 100) / 100;
  }
  // Live batch: corrections to apply now on top of `cur` (the ECU table), clamped per batch and per session.
  batch(cur){
    const S = this.S, f = this.field(), z = Float32Array.from(cur); let n = 0;
    for (let k = 0; k < z.length; k++){
      if (isNaN(f[k])) continue;
      // what the data asks for, expressed against the current table (ref == cur after re-referencing)
      const want = (this.ref[k] * f[k]) / cur[k] - 1;
      if (Math.abs(want) * 100 < S.deadband) continue;
      const step = Math.max(-S.stepClamp, Math.min(S.stepClamp, want * 100)) / 100;
      const v = this.clampCell(k, cur[k] * (1 + step));
      if (Math.abs(v - cur[k]) >= 0.01){ z[k] = v; n++; }
    }
    this.stats.batches++; this.stats.cellsChanged += n;
    return { z, n };
  }
  // After a write: the data was measured against `before`; the ECU now runs `after`. Move the reference so
  // the accumulated evidence asks only for what is still missing, and let old evidence fade (Live memory).
  rereference(before, after, dtSec){
    const N = this.N, C = this.C, d = new Float64Array(N); let any = false;
    for (let k = 0; k < N; k++){ const a = this.ref[k], n = after[k]; if (a > 0 && n > 0 && n !== a){ d[k] = Math.log(n / a); any = true; } this.ref[k] = n; }
    if (any){ const A = this.A, b = this.b;
      for (let k = 0; k < N; k++){ const r = (k / C) | 0, c = k % C; let s = 0;
        for (let dr = -1; dr <= 1; dr++){ const rr = r + dr; if (rr < 0 || rr >= this.R) continue;
          for (let dc = -1; dc <= 1; dc++){ const cc = c + dc; if (cc < 0 || cc >= C) continue; const a = A[k * 9 + (dr + 1) * 3 + dc + 1]; if (a) s += a * d[rr * C + cc]; } }
        b[k] -= s; this.tlw[k] -= this.tw[k] * d[k]; } }
    const mem = Math.max(5, this.S.memory || 180), decay = Math.exp(-Math.max(0.5, dtSec || this.S.batchSec) * Math.LN2 / mem);
    for (let i = 0; i < this.A.length; i++) this.A[i] *= decay;
    for (let k = 0; k < N; k++){ this.b[k] *= decay; this.tw[k] *= decay; this.tlw[k] *= decay; }
    this.ver++;
  }
  // Proposal (nothing applied to the ECU yet): reference table × fitted correction, session clamp.
  proposal(){
    const f = this.field(), z = Float32Array.from(this.ref); let n = 0;
    for (let k = 0; k < z.length; k++){
      if (isNaN(f[k])) continue; n++;
      if (Math.abs(f[k] - 1) * 100 >= this.S.deadband) z[k] = this.clampCell(k, this.ref[k] * f[k]);
    }
    return { z, n };
  }
  pendingPct(){ const f = this.field(); return Array.from(f, (v, k) => isNaN(v) ? NaN : (this.ref[k] * v / (this.t.ecu ? this.t.ecu[k] : this.ref[k]) - 1) * 100); }
}

// Build an autotune sample from live channels using the VE table's axis channels.
// Values whose definition text matches re (cached per definition load); null when the channel has no text values.
const _okCache = { ver: -1, m: new Map() };
function okValues(id, re){
  if (_okCache.ver !== Defs.ver){ _okCache.ver = Defs.ver; _okCache.m = new Map(); }
  const key = id + re.source; if (_okCache.m.has(key)) return _okCache.m.get(key);
  const l = Defs.data && Defs.data.links.get(id);
  const s = l && l.text.length ? new Set(l.text.filter(t => re.test(t.t)).map(t => t.v)) : null;
  _okCache.m.set(key, s); return s;
}
// Wideband ready: Int. WB Status "Running" (v62: 3) and sensor / heater status "OK" (v62: 3).
function wbReady(stat, sens, heat){
  const sOk = okValues(CH.WBSTAT, /^running$/i), nOk = okValues(CH.WBSENS, /^ok$/i), hOk = okValues(CH.WBHEAT, /^ok$/i);
  if (sOk || nOk || hOk)
    return (!sOk || !isFinite(stat) || sOk.has(stat)) && (!nOk || !isFinite(sens) || nOk.has(sens)) && (!hOk || !isFinite(heat) || hOk.has(heat));
  if (AT.S.wbOk && isFinite(stat)) return stat === AT.S.wbOk[0] && (!isFinite(sens) || sens === AT.S.wbOk[1]);
  return true;     // unknown meaning: not gated (lambda window still applies)
}
// Overrun / fuel cut: v62 states 2 Cutting, 3 Overrun - Hold, 4 Returning. (0 Inactive, 1 Init delay, 5 Fuel Add are fuelling.)
function overrunActive(v){
  if (!isFinite(v)) return false;
  const act = okValues(CH.OVERRUN, /cut|hold|return/i);
  if (act) return act.has(v);
  return v !== 0;
}
function liveSample(t, ve){
  return { t, rpm: Live.get(CH.RPM), x: Live.has(ve.xId) ? Live.get(ve.xId) : Live.get(CH.RPM), y: Live.has(ve.yId) ? Live.get(ve.yId) : Live.get(CH.MAP),
    map: Live.has(CH.MAP) ? Live.get(CH.MAP) : Live.get(CH.LOAD), tps: Live.get(CH.TPS),
    afr: Live.has(CH.AFR) ? Live.get(CH.AFR) : Live.get(CH.LAMBDA) * 14.7, tgt: Live.get(CH.TARGET), trim: Live.get(CH.TRIM),
    clt: Live.get(CH.CLT), wb: wbReady(Live.get(CH.WBSTAT), Live.get(CH.WBSENS), Live.get(CH.WBHEAT)), ovr: overrunActive(Live.get(CH.OVERRUN)),
    pw: Live.has(CH.PW) ? Live.get(CH.PW) : NaN, ae: Live.has(CH.AE) ? Live.get(CH.AE) : NaN };
}

/* ── Autotune controller ─────────────────────────────────────────────────── */
const AT = {
  S: Object.assign({}, AT_DEFAULTS), running: false, mode: 'live', tuner: null, writing: false, busy: false,
  lastBatchT: 0, safetyLatched: false, knock: null, lastKnock: NaN, logInfo: null,
  load(){ try { Object.assign(this.S, JSON.parse(localStorage.getItem('me442tune.at') || '{}')); } catch(e){} },
  save(){ try { localStorage.setItem('me442tune.at', JSON.stringify(this.S)); } catch(e){} },
  start(){
    const ve = roleTable('ve');
    if (!ve || !ve.p) return toast('Pick the VE table and read it from the ECU first.', true);
    if (!App.session) return toast('Connect to the ECU (or the emulator) first.', true);
    if (!Live.has(CH.AFR) && !Live.has(CH.LAMBDA)) return toast('No wideband AFR/lambda channel in the live stream.', true);
    if (!Live.has(CH.TARGET)) return toast('No "Inj. Target AFR" (581) in the live stream.', true);
    const dirty = ve.edit && ve.ecu && ve.edit.some((v, i) => v !== ve.ecu[i]);
    if (TX.armed && dirty) return toast('The VE table has unwritten edits. Write or revert them before live autotune.', true);
    this.tuner = new VeTuner(ve, this.S); this._lastWrite = 0;
    this.running = true; this.writing = TX.armed && !!ve.blob; this.lastBatchT = performance.now(); this.safetyLatched = false;
    logAct(`Autotune started (${this.writing ? 'writing to ECU RAM each batch' : 'building a proposal — writes locked'}).`, 'o');
    UI.refreshAT();
  },
  stop(why){
    if (!this.running) return; this.running = false; this.writing = false;
    logAct('Autotune stopped' + (why ? ' (' + why + ')' : '') + '.', why ? 'w' : '');
    const ve = this.tuner?.t;
    if (ve && this.tuner.stats.used && !(TX.armed)){ const pr = this.tuner.proposal(); if (pr.n){ ve.proposal = pr.z; ve.propSrc = 'VE autotune'; } }
    UI.refreshAT(); UI.renderGrid();
  },
  onSample(t){
    // knock tracking for the ignition helper (only if the ECU streams a knock counter)
    if (Live.has(708)){
      const k = Live.get(708), ign = roleTable('ign');
      if (ign && ign.p && isFinite(this.lastKnock) && k > this.lastKnock){
        if (!this.knock || this.knock.length !== ign.p.rows * ign.p.cols) this.knock = new Float32Array(ign.p.rows * ign.p.cols);
        const ax = axisPos(ign.p.x, Live.get(ign.xId)), ay = axisPos(ign.p.y, Live.get(ign.yId));
        const r = ay.f < 0.5 ? ay.i0 : ay.i1, c = ax.f < 0.5 ? ax.i0 : ax.i1; this.knock[r * ign.p.cols + c] += k - this.lastKnock;
      }
      this.lastKnock = k;
    }
    const ve = roleTable('ve');
    // Lean-under-boost monitor runs whenever connected, autotune or not.
    const map = Live.has(CH.MAP) ? Live.get(CH.MAP) : Live.get(CH.LOAD), afr = Live.has(CH.AFR) ? Live.get(CH.AFR) : Live.get(CH.LAMBDA) * 14.7, tgt = Live.get(CH.TARGET);
    const dt = this._lt ? Math.min(0.5, t - this._lt) : 0; this._lt = t;
    if (map > this.S.leanMap && afr > tgt + this.S.leanMargin && wbReady(Live.get(CH.WBSTAT), Live.get(CH.WBSENS), Live.get(CH.WBHEAT))){ this._lean = (this._lean || 0) + dt; if (this._lean > this.S.leanTime) this.safety(map, afr, tgt); }
    else this._lean = 0;
    if (!this.running || !ve || !ve.p || this.tuner?.t !== ve) return;
    const r = this.tuner.feed(liveSample(t, ve));
    if (r === 'SAFETY') return;
    if (performance.now() - this.lastBatchT >= Math.max(this.writing ? 2 : 1, this.S.batchSec) * 1000 && !this.busy){ this.lastBatchT = performance.now(); this.runBatch(); }
  },
  async runBatch(){
    const ve = this.tuner.t;
    if (this.writing && TX.armed && ve.blob){
      const { z, n } = this.tuner.batch(ve.ecu);
      if (!n){ UI.refreshAT(); return; }
      this.busy = true;
      const before = Float32Array.from(ve.ecu), now = performance.now(), dtSec = this._lastWrite ? (now - this._lastWrite) / 1000 : this.S.batchSec;
      try {
        await writeTable(ve, z, `autotune: ${n} cells`);
        ve.edit = Float32Array.from(ve.ecu);
        this.tuner.rereference(before, ve.ecu, dtSec); this._lastWrite = now;
        this.tuner.settleUntil = performance.now() / 1000 + this.S.settle;
      } catch(e){ toast('Autotune write failed: ' + e.message, true); this.stop('write failed'); }
      finally { this.busy = false; }
    } else {
      if (this.writing && !TX.armed){ this.writing = false; logAct('Writes disarmed — autotune continues as a proposal.', 'w'); }
      const pr = this.tuner.proposal(); if (pr.n){ ve.proposal = pr.z; ve.propSrc = 'VE autotune'; }
    }
    UI.refreshAT(); UI.renderGrid();
  },
  safety(map, afr, tgt){
    if (this.safetyLatched) return;
    this.safetyLatched = true;
    const wasRunning = this.running;
    if (this.running) this.stop('SAFETY: lean under boost');
    disarm('lean under boost');
    logAct(`SAFETY STOP: AFR ${afr.toFixed(2)} vs target ${tgt.toFixed(2)} at ${map.toFixed(0)} kPa for more than ${this.S.leanTime}s.`, 'e');
    UI.alarm('LEAN UNDER BOOST', `AFR ${afr.toFixed(1)} vs target ${tgt.toFixed(1)} at ${map.toFixed(0)} kPa. ${wasRunning ? 'Autotune stopped. ' : ''}Writes disarmed. Lift off and check fuelling before continuing.`);
  },
  // From-log mode: run a recorded ME442 Dash CSV through the same filters and propose a table.
  runLog(text, name){
    const ve = roleTable('ve');
    if (!ve || !ve.p) return toast('Pick the VE table and read it (or load a .mecal) first.', true);
    const lines = text.split(/\r?\n/).filter(l => l && !l.startsWith('#'));
    if (lines.length < 2) return toast('That CSV has no data rows.', true);
    // ME442 Dash v1/v2: "Time (s),Name [id],…". Columns without [id] (v2 calculated channels) are ignored;
    // matching is by ID first, then by channel name for columns that carry no ID.
    const head = parseCsvLine(lines[0]);
    const col = {}, byName = new Map(); let tCol = head.findIndex(h => /^\s*time/i.test(h)); if (tCol < 0) tCol = 0;
    head.forEach((h, i) => { const m = h.match(/^(.*?)\s*\[(\d+)\]\s*$/); if (m) col[+m[2]] = i; else byName.set(h.trim().toLowerCase(), i); });
    for (const id of Object.values(CH)) if (col[id] === undefined){
      for (const n of [nameFor(id), NAMES[id]]) if (n && byName.has(n.toLowerCase())){ col[id] = byName.get(n.toLowerCase()); break; }
    }
    if (col[ve.xId] === undefined || col[ve.yId] === undefined) for (const id of [ve.xId, ve.yId]) if (col[id] === undefined){ const n = nameFor(id).toLowerCase(); if (byName.has(n)) col[id] = byName.get(n); }
    const need = [CH.RPM, CH.TARGET]; const miss = need.filter(id => col[id] === undefined);
    if (col[CH.AFR] === undefined && col[CH.LAMBDA] === undefined) miss.push(CH.AFR);
    if (miss.length) return toast('Log is missing: ' + miss.map(nameFor).join(', '), true);
    const g = (f, id) => col[id] === undefined ? NaN : parseFloat(f[col[id]]);
    const tn = new VeTuner(ve, this.S);
    for (let i = 1; i < lines.length; i++){
      const f = lines[i].includes('"') ? parseCsvLine(lines[i]) : lines[i].split(','), t = parseFloat(f[tCol]); if (!isFinite(t)) continue;
      const map = isFinite(g(f, CH.MAP)) ? g(f, CH.MAP) : g(f, CH.LOAD);
      const y = isFinite(g(f, ve.yId)) ? g(f, ve.yId) : map;
      const st = g(f, CH.WBSTAT), sn = g(f, CH.WBSENS), ht = g(f, CH.WBHEAT);
      tn.feed({ t, rpm: g(f, CH.RPM), x: isFinite(g(f, ve.xId)) ? g(f, ve.xId) : g(f, CH.RPM), y, map, tps: g(f, CH.TPS) || 0,
        afr: isFinite(g(f, CH.AFR)) ? g(f, CH.AFR) : g(f, CH.LAMBDA) * 14.7, tgt: g(f, CH.TARGET), trim: g(f, CH.TRIM),
        clt: isFinite(g(f, CH.CLT)) ? g(f, CH.CLT) : 90, wb: isFinite(st) ? wbReady(st, sn, ht) : true, ovr: overrunActive(g(f, CH.OVERRUN)), pw: g(f, CH.PW), ae: g(f, CH.AE) });
    }
    const pr = tn.proposal();
    this.tuner = tn; this.logInfo = { name, rows: lines.length - 1 };
    if (!pr.n){ toast(`No usable steady-state samples in ${name}. See the rejection counts.`, true); UI.refreshAT(); return; }
    ve.proposal = pr.z; ve.propSrc = 'log: ' + name;
    logAct(`Log "${name}": ${tn.stats.used} of ${tn.stats.samples} samples used, ${pr.n} cells proposed.`, 'o');
    UI.select(ve.id, 'proposal'); UI.refreshAT();
  },
};


/* ── Ignition proposals: only ever retard ────────────────────────────────── */
function igCapProposal(t, taper, capStart, target){
  const p = t.p, z = Float32Array.from(t.edit); let n = 0, maxCut = 0;
  for (let r = 0; r < p.rows; r++){
    const load = p.rows > 1 ? p.y[r] : 0; if (!(load > taper)) continue;
    const cap = Math.max(0, capStart + (target - capStart) * (load - taper) / Math.max(1, 200 - taper));
    for (let c = 0; c < p.cols; c++){ const k = r * p.cols + c; if (z[k] > cap){ maxCut = Math.max(maxCut, z[k] - cap); z[k] = Math.round(cap * 10) / 10; n++; } }
  }
  return { z, n, maxCut };
}
function igKnockProposal(t, events){
  const z = Float32Array.from(t.edit); let n = 0;
  for (let k = 0; k < z.length; k++) if (events[k] > 0){ z[k] = Math.max(BOUNDS.ign[0], z[k] - Math.min(4, events[k])); n++; }
  return { z, n };
}

/* ═══════════════════════════════════════════════════════════════════════════
   Tuning inside the dashboard: one connection, table panels, tuning panel
   ═══════════════════════════════════════════════════════════════════════════ */
// Live values for the tuning engine come straight from the dashboard's sample store.
const Live = {
  get(id){ const c = App.idMap && App.idMap.get(id); return c ? c.last : NaN; },
  has(id){ return !!(App.idMap && App.idMap.has(id)); },
  get ids(){ return App.store ? App.store.chans.filter(c => c.id !== null).map(c => c.id) : []; },
  get times(){ return App.reportTimes; },
};
// Activity log shared by every Tuning panel.
App.act = [];
function logAct(msg, cls){
  const d = new Date(), p = v => String(v).padStart(2, '0');
  App.act.push({ t: `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`, msg, cls: cls || '' });
  if (App.act.length > 300) App.act.shift();
  for (const q of tunePanels()) q.renderLog();
  if (cls === 'e') console.warn('[ME442 tune]', msg);
}
const tFmt = (v, d, sign) => { if (!isFinite(v)) return '—'; let s = v.toFixed(d); if (/^-0(\.0+)?$/.test(s)) s = s.slice(1); return sign && v > 0 ? '+' + s : s; };
const fmtAxis = v => Math.abs(v - Math.round(v)) < 1e-4 ? String(Math.round(v)) : v.toFixed(1);
const RAMP = ['#2c6fbb', '#2a9d8f', '#58b368', '#e9c46a', '#f08a3c', '#d9453c'];
function lerpHex(a, b, t){ const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); return '#' + [16, 8, 0].map(s => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * t).toString(16).padStart(2, '0')).join(''); }
function rampColor(u){ u = Math.max(0, Math.min(1, u)) * (RAMP.length - 1); const i = Math.min(RAMP.length - 2, Math.floor(u)); return lerpHex(RAMP[i], RAMP[i + 1], u - i); }
function divColor(u){ u = Math.max(-1, Math.min(1, u)); return u < 0 ? lerpHex('#3a3e45', '#3b82f6', -u) : lerpHex('#3a3e45', '#f97316', u); }
function seqColor(u){ return lerpHex('#1e2024', '#338ced', Math.max(0, Math.min(1, u))); }
function isDarkHex(hex){ const p = parseInt(hex.slice(1), 16); return (0.299 * ((p >> 16) & 255) + 0.587 * ((p >> 8) & 255) + 0.114 * (p & 255)) < 120; }
const tablePanels = () => App.panels.filter(p => p instanceof TablePanel);
const tunePanels = () => App.panels.filter(p => p instanceof TunePanel);

// Confirmation dialog (promise of the pressed button's key).
function tmodal(title, body, buttons){
  return new Promise(resolve => {
    const root = el('div', 'tmodal'), d = el('div', 'dialog'); d.setAttribute('role', 'dialog');
    d.appendChild(el('h3', null, title));
    if (typeof body === 'string') d.appendChild(el('p', null, body)); else if (body) d.appendChild(body);
    const row = el('div', 'row');
    for (const b of buttons){ const bt = el('button', b.cls || '', b.label); bt.dataset.k = b.key; if (b.disabled) bt.disabled = true; bt.onclick = () => { root.remove(); resolve(b.key); }; row.appendChild(bt); }
    d.appendChild(row); root.appendChild(d); document.body.appendChild(root);
    root.addEventListener('keydown', e => { if (e.key === 'Escape'){ root.remove(); resolve(null); } });
    setTimeout(() => (d.querySelector('input,button.primary,button.danger') || d.querySelector('button'))?.focus(), 0);
  });
}
// Backups: always kept in the browser; also saved as JSON in Logs/Backups when the folder is allowed.
// If there is no folder, the JSON is downloaded when writes are armed (before any write can happen).
async function saveBackupFile(t, allowDownload){
  if (!t.backup || t.backupFile) return;
  const blob = new Blob([JSON.stringify(t.backup, null, 1)], { type: 'application/json' }), name = `ME442 backup ${safeName(t.name)} ${stamp()}.json`;
  const dir = await ensureLogsDir(false);
  if (dir){ try { const sub = await dir.getDirectoryHandle('Backups', { create: true }), fh = await sub.getFileHandle(name, { create: true }), w = await fh.createWritable(); await w.write(blob); await w.close();
    t.backupFile = true; logAct(`Backed up "${t.name}" → ${dir.name}/Backups/${name}`, 'o'); return; } catch(e){} }
  if (allowDownload){ download(blob, name); t.backupFile = true; logAct(`Backed up "${t.name}" (downloaded ${name}).`, 'o'); }
  else logAct(`Backed up "${t.name}" in the browser${t.backupStored ? '' : ' (failed)'}; a file copy is saved when you arm writes.`, '');
}

// UI hooks the tuning engine calls.
const UI = {
  lastInfo: null, txCount: 0,
  renderGrid(){ for (const p of tablePanels()) p.renderGrid(); },
  refreshButtons(){ for (const p of tablePanels()) p.refreshButtons(); for (const q of tunePanels()) q.refresh(); refreshArmUi(); },
  refreshAT(){ for (const q of tunePanels()) q.refreshAT(); refreshArmUi(); },
  refreshBurn(){ refreshArmUi(); for (const q of tunePanels()) q.renderList(); for (const p of tablePanels()) p.refreshButtons(); },
  refreshArm(){ refreshArmUi(); for (const p of tablePanels()) p.refreshButtons(); for (const q of tunePanels()) q.refresh(); },
  renderList(){ for (const q of tunePanels()) q.renderList(); for (const p of tablePanels()) p.buildHead(); },
  select(id, view){
    let p = tablePanels().find(q => q.table() && q.table().id === id);
    if (!p){ const t = Tables.get(id); if (t && t.role) p = tablePanels().find(q => q.spec.role === t.role); }
    if (!p){ addPanel({ type: 'table', tableId: id, role: null, span: 1, h: 440, edit: true }); p = tablePanels().find(q => q.spec.tableId === id); }
    if (p){ if (view) p.setView(view); p.el.scrollIntoView({ block: 'nearest' }); }
  },
  alarm(title, text){ App.extAlarm = { title, text, until: performance.now() + 2000 }; evalAlarms(); setTimeout(evalAlarms, 2050); },
};
function refreshArmUi(){
  const b = $('btnArm'); if (!b) return;
  b.classList.toggle('armed', TX.armed); b.textContent = TX.armed ? '⚠ WRITES ARMED' : '🔒 Writes locked';
  const n = [...Tables.values()].filter(t => t.ramDirty).length, bb = $('btnBurn');
  bb.classList.toggle('hidden', !n); bb.textContent = `Burn to flash (${n})`; bb.disabled = !(TX.armed && n && App.session);
  $('hudArm').classList.toggle('hidden', !TX.armed);
  $('hudAT').classList.toggle('hidden', !AT.running); $('hudAT').textContent = AT.running ? (AT.writing ? 'AUTOTUNE ✎' : 'AUTOTUNE') : '';
}

// Called when the ECU identifies itself: built-in v62 definitions, saved roles, then read the main tables.
function tuneOnInfo(info){
  UI.lastInfo = info;
  if (Defs.source !== 'file'){
    if (matchesV62(info)){ if (Defs.source !== 'builtin'){ applyDefs(builtinDefs(), 'built-in', 'builtin'); logAct('ECU is ME442-V2B-PNP v62: using built-in definitions (VE 4353, ignition 4100, AFR target 4352).', 'o'); } }
    else logAct(`No built-in definitions for ${info.product} ${info.model} v${info.version}. Load the .mefw/.mecal in the Tuning panel, or scan.`, 'w');
  }
  loadSavedRoles(); UI.renderList();
  setTimeout(() => autoReadTables(), 400);
}
// Read-only: fetch the VE / ignition / AFR target tables so the table panels can show them.
async function autoReadTables(){
  const s = App.session; if (!s || s.kind === 'replay') return;
  for (const r of ['ve', 'ign', 'afr']){
    const t = roleTable(r); if (!t || t.blob || App.session !== s) continue;
    try { await readTable(t); logAct(`Read "${t.name}" (${t.p.rows}×${t.p.cols}).`); } catch(e){ logAct(`Read "${t.name}" failed: ${e.message}`, 'e'); }
    for (const p of tablePanels()) if (p.table() === t){ p.buildHead(); p.renderGrid(true); }
  }
  UI.refreshButtons();
}
function tuneOnLost(){
  disarm('connection lost');
  if (AT.running && AT.mode === 'live') AT.stop('connection lost');
  for (const t of Tables.values()){ t.blob = null; }      // a fresh read (and verify base) is required after reconnecting
  UI.refreshButtons();
}

/* ── Actions ────────────────────────────────────────────────────────────── */
async function doReadTable(t){
  if (!t) return; if (!App.session) return toast('Connect first.', true);
  try { await readTable(t); logAct(`Read "${t.name}" (${t.p.rows}×${t.p.cols}).`); }
  catch(e){ toast(`Read failed: ${e.message}`, true); logAct(`Read "${t.name}" failed: ${e.message}`, 'e'); }
  UI.renderList(); for (const p of tablePanels()) if (p.table() === t) p.renderGrid(true); UI.refreshButtons();
}
async function doWriteTable(t){
  if (!t) return;
  let n = 0, mx = 0; for (let k = 0; k < t.edit.length; k++){ const d = t.edit[k] - t.ecu[k]; if (d){ n++; mx = Math.max(mx, Math.abs(d)); } }
  const bad = checkBounds(t, t.edit); if (bad) return toast('Refused: ' + bad, true);
  const k = await tmodal('Write to ECU RAM?', `${n} cells in "${t.name}" will change (largest change ${tFmt(mx, 2)}). The ECU uses the new values immediately; they are lost at power-off unless you burn them. The table is read back and compared after writing.`,
    [{ key: 'no', label: 'Cancel' }, { key: 'yes', label: `Write ${n} cells`, cls: 'primary' }]);
  if (k !== 'yes') return;
  try { await writeTable(t, t.edit, `${n} cells, manual`); toast('Written and verified.'); } catch(e){ toast(e.message, true); }
  UI.renderGrid(); UI.refreshButtons();
}
async function doRestoreTable(t){
  if (!t || !t.backup) return;
  const armed = TX.armed && t.blob && App.session;
  const k = await tmodal('Restore backup?', `Put the values backed up at ${new Date(t.backup.t).toLocaleString()} back into "${t.name}"${armed ? ' and write them to ECU RAM (then verify)' : ' (editor only — writes are locked)'}.`,
    [{ key: 'no', label: 'Cancel' }, { key: 'yes', label: armed ? 'Restore and write' : 'Restore in editor', cls: armed ? 'danger' : 'primary' }]);
  if (k !== 'yes') return;
  t.undo.push(Float32Array.from(t.edit)); t.edit = Float32Array.from(t.backup.z);
  if (armed){ try { await writeTable(t, t.edit, 'restore backup'); toast('Backup restored to ECU RAM and verified.'); } catch(e){ toast(e.message, true); } }
  UI.renderGrid(); UI.refreshButtons();
}
async function doArm(){
  if (TX.armed){ disarm('by user'); return; }
  if (!App.session || App.session.kind === 'replay') return toast('Connect to the ECU first.', true);
  const body = el('div');
  body.appendChild(el('p', null, 'Arming lets the app send SetTable to the ECU. Every written table is read back and compared; any mismatch disarms immediately. Each table is backed up when first read, and a table cannot be written before it has a backup.'));
  body.appendChild(el('p', null, 'Changes go to ECU RAM only. Nothing is stored permanently unless you press Burn to flash.'));
  const lab = el('label'), cb = el('input'); cb.type = 'checkbox'; lab.append(cb, el('span', null, 'I understand that written values change how the engine runs right away.')); body.appendChild(lab);
  const p = tmodal('Arm writes?', body, [{ key: 'no', label: 'Cancel' }, { key: 'yes', label: 'Arm writes', cls: 'danger', disabled: true }]);
  const btn = document.querySelector('.tmodal button[data-k=yes]'); cb.onchange = () => { btn.disabled = !cb.checked; };
  if (await p !== 'yes') return;
  for (const t of Tables.values()) if (t.backup && !t.backupFile) await saveBackupFile(t, true);
  arm();
}
async function doBurn(){
  const list = [...Tables.values()].filter(t => t.ramDirty); if (!list.length) return;
  const body = el('div'); body.appendChild(el('p', null, 'Store these tables in the ECU\'s flash memory (StoreInNVM). After this they survive power-off. Make sure the engine runs well on the current values first.'));
  const ul = el('ul'); for (const t of list) ul.appendChild(el('li', null, t.name)); body.appendChild(ul);
  const lab = el('label'), cb = el('input'); cb.type = 'checkbox'; lab.append(cb, el('span', null, 'Burn these tables now.')); body.appendChild(lab);
  const p = tmodal('Burn to flash?', body, [{ key: 'no', label: 'Cancel' }, { key: 'yes', label: `Burn ${list.length} table${list.length > 1 ? 's' : ''}`, cls: 'danger', disabled: true }]);
  const btn = document.querySelector('.tmodal button[data-k=yes]'); cb.onchange = () => { btn.disabled = !cb.checked; };
  if (await p !== 'yes') return;
  try { await burnTables(list); toast('Burned to flash.'); } catch(e){ toast('Burn failed: ' + e.message, true); logAct('Burn failed: ' + e.message, 'e'); }
}
async function doScan(){
  if (!App.session) return toast('Connect first.', true);
  const body = el('div');
  body.appendChild(el('p', null, 'Reads table IDs one by one with GetTable (read-only) and lists what answers. Only needed without a definition file.'));
  const r = el('div', 'row'), a = el('input'), b = el('input'); a.type = b.type = 'number'; a.value = 4096; b.value = 4863; a.style.width = b.style.width = '90px';
  r.append(el('span', null, 'IDs'), a, el('span', null, 'to'), b); body.appendChild(r);
  const prog = el('div', 'note'), list = el('div', 'scanlist'); body.append(prog, list);
  const done = tmodal('Scan tables', body, [{ key: 'close', label: 'Close' }, { key: 'scan', label: 'Start scan', cls: 'primary' }]);
  const startBtn = document.querySelector('.tmodal button[data-k=scan]');
  startBtn.onclick = async e => {
    e.stopPropagation(); startBtn.disabled = true; list.textContent = '';
    const s = App.session, from = +a.value, to = +b.value; let found = 0, timeouts = 0;
    for (let id = from; id <= to && App.session === s; id++){
      prog.textContent = `Reading ID ${id}… (${found} found)`;
      try {
        const blob = await s.getTable(id, 600); timeouts = 0; const p = parseBlob(blob); found++;
        const t = tableRec(id); if (!t.p){ t.p = p; t.ecu = Float32Array.from(p.z); t.edit = Float32Array.from(p.z); }
        let lo = Infinity, hi = -Infinity; for (const v of p.z){ lo = Math.min(lo, v); hi = Math.max(hi, v); }
        const row = el('div', 'scanrow'); row.append(el('span', 'mono', String(id)), el('span', null, `${p.rows}×${p.cols}`), el('span', null, `${t.def ? t.name + ' · ' : ''}${tFmt(lo, 1)} … ${tFmt(hi, 1)}`));
        const sel = el('select'); for (const [v, l] of [['', '—'], ['ve', 'VE'], ['ign', 'Ignition'], ['afr', 'AFR target']]){ const o = el('option', null, l); o.value = v; sel.appendChild(o); }
        sel.value = t.role || ''; sel.onchange = () => { setRole(t, sel.value || null); UI.renderList(); }; row.appendChild(sel); list.appendChild(row);
      } catch(err){ if (/timeout/.test(err.message)){ if (++timeouts >= 5){ prog.textContent = 'Stopped: the ECU stopped answering.'; break; } } }
    }
    if (!/Stopped/.test(prog.textContent)) prog.textContent = `Done: ${found} tables found. Open one and press Read (with backup) before any write.`;
    startBtn.disabled = false; UI.renderList();
  };
  await done; UI.renderList(); UI.renderGrid();
}
async function loadDefsFile(file){
  try {
    const buf = await file.arrayBuffer(), u8 = new Uint8Array(buf);
    const xml = String.fromCharCode(...u8.subarray(0, 4)) === 'MEFW' ? mefwToXml(buf) : new TextDecoder().decode(u8);
    const data = parseDefXml(xml);
    if (!data.tables.length && !data.links.size) throw new Error('no tables or channels found');
    applyDefs(data, file.name, 'file');
    logAct(`Loaded definitions from ${file.name}: ${data.tables.length} tables.`, 'o');
    UI.renderList(); UI.renderGrid(); UI.refreshButtons();
  } catch(e){ toast('Could not read definitions: ' + e.message, true); }
}

/* ── Table panel: an ECU table with live cursor, proposals and editing ───── */
class TablePanel extends Panel {
  constructor(spec){
    super(spec);
    if (spec.role === undefined) spec.role = 've'; spec.view = spec.view || 'values';
    this.cells = new Set(); this.anchor = null; this.trail = []; this.lastVer = -1;
    this.wrap = el('div', 'tgw'); this.wrap.tabIndex = 0;
    this.box = el('div', 'tgbox'); this.grid = el('table', 'tgrid'); this.ov = el('canvas', 'tgov');
    this.msg = el('div', 'tgmsg'); this.legend = el('div', 'tglegend');
    this.box.append(this.grid, this.ov); this.wrap.append(this.msg, this.box); this.body.append(this.wrap, this.legend);
    this.buildHead(); this.wireGrid();
    new ResizeObserver(() => { this.measureGrid(); }).observe(this.wrap);
  }
  table(){ return this.spec.tableId ? Tables.get(this.spec.tableId) || null : (this.spec.role ? roleTable(this.spec.role) : null); }
  addChannel(){}
  buildHead(){
    const t = this.table(), s = this.spec;
    const read = el('button', 'ghost', 'Read'); read.title = 'Read this table from the ECU (read-only)'; read.onclick = () => doReadTable(this.table());
    const vs = el('select'); vs.title = 'What the cells show';
    for (const [v, l] of [['values', 'Values'], ['proposal', 'Proposal'], ['diff', 'Diff vs backup'], ['coverage', 'Coverage'], ['pending', 'Pending %']]){ const o = el('option', null, l); o.value = v; if (v === s.view) o.selected = true; vs.appendChild(o); }
    vs.onchange = () => this.setView(vs.value);
    const ed = el('button', 'ghost' + (s.edit ? ' sel' : ''), '✎ Edit'); ed.title = 'Show editing tools'; ed.onclick = () => { s.edit = !s.edit; viewChanged(); this.buildHead(); };
    this.headCommon([read, vs, ed]); this.readBtn = read; this.viewSel = vs;
    const ttl = this.head.querySelector('.ttl');
    ttl.textContent = s.title || (t ? t.name : ({ ve: 'VE table', ign: 'Ignition table', afr: 'AFR target table' }[s.role] || 'Table'));
    if (t){ const tag = el('span', 'role ' + (t.role || ''), t.role ? ROLE_LABEL[t.role] : 'ID ' + t.id); tag.title = `${t.name} · ID ${t.id}${t.ramDirty ? ' · written to RAM, not burned' : ''}`; ttl.after(tag); if (t.ramDirty) tag.after(el('span', 'badge warn', 'RAM'));}
    this.tools = null;
    if (s.edit){
      const bar = el('div', 'tgtools'), B = (txt, title, fn, cls) => { const b = el('button', cls || '', txt); b.title = title; b.onclick = fn; bar.appendChild(b); return b; };
      this.bWrite = B('Write', 'Write edited values to ECU RAM, then read back and verify', () => doWriteTable(this.table()), 'primary');
      this.bRevert = B('Revert', 'Discard local edits', () => { const t2 = this.table(); if (!t2) return; t2.undo.push(Float32Array.from(t2.edit)); t2.edit = Float32Array.from(t2.ecu); UI.renderGrid(); UI.refreshButtons(); });
      this.bRestore = B('Restore backup', 'Restore the backup taken at first read', () => doRestoreTable(this.table()));
      bar.appendChild(el('span', 'vsep'));
      B('↶', 'Undo (Ctrl+Z)', () => this.undo(), 'ghost'); B('↷', 'Redo (Ctrl+Y)', () => this.redo(), 'ghost');
      B('−', 'Decrease selection (−)', () => this.step(-1));
      this.stepIn = el('input'); this.stepIn.type = 'number'; this.stepIn.value = 2; this.stepIn.step = 0.5; this.stepIn.title = 'Step: % for VE/AFR, degrees for ignition'; bar.appendChild(this.stepIn);
      B('+', 'Increase selection (+)', () => this.step(1));
      this.setIn = el('input'); this.setIn.type = 'number'; this.setIn.step = 'any'; this.setIn.placeholder = 'value'; bar.appendChild(this.setIn);
      this.setIn.addEventListener('keydown', e => { if (e.key === 'Enter'){ this.setValue(); this.wrap.focus(); } });
      B('Set', 'Set selection to value', () => this.setValue()); B('Interp', 'Interpolate the selection from its corners', () => this.interp()); B('Smooth', 'Smooth the selection', () => this.smooth());
      bar.appendChild(el('span', 'vsep'));
      this.bAccS = B('Accept sel.', 'Copy proposal values into the editor for the selected cells', () => this.accept(false));
      this.bAccA = B('Accept all', 'Copy all proposal values into the editor', () => this.accept(true));
      this.bDisc = B('Discard', 'Discard the proposal', () => { const t2 = this.table(); if (t2){ t2.proposal = null; this.setView('values'); UI.refreshButtons(); } }, 'ghost');
      this.head.appendChild(bar); this.tools = bar;
    }
    this.refreshButtons(); this.renderGrid(true);
  }
  menu(anchor){
    const p = openPop(anchor), s = this.spec; p.appendChild(el('h4', null, 'Table'));
    const opts = [['ve', 'VE (role)'], ['ign', 'Ignition (role)'], ['afr', 'AFR target (role)']];
    for (const [r, l] of opts){ const b = el('button', 'mi' + (!s.tableId && s.role === r ? ' sel' : ''), l); b.onclick = () => { closePops(); s.role = r; s.tableId = null; this.trail = []; viewChanged(); this.buildHead(); }; p.appendChild(b); }
    const other = el('button', 'mi', 'Other table…'); other.onclick = async () => { closePops(); const id = await pickTable(); if (id){ s.tableId = id; s.role = null; this.trail = []; viewChanged(); this.buildHead(); } }; p.appendChild(other);
    const t = this.table();
    if (t){
      p.appendChild(el('hr'));
      const rl = el('label', null, 'This table\'s role'), rs = el('select');
      for (const [v, l] of [['', 'none'], ['ve', 'VE'], ['ign', 'Ignition'], ['afr', 'AFR target']]){ const o = el('option', null, l); o.value = v; if ((t.role || '') === v) o.selected = true; rs.appendChild(o); }
      rs.onchange = () => { setRole(t, rs.value || null); UI.renderList(); }; rl.appendChild(rs); p.appendChild(rl);
      if (t.p){ const ex = el('button', 'mi', 'Export as JSON'); ex.onclick = () => { closePops(); download(new Blob([JSON.stringify({ id: t.id, name: t.name, x: Array.from(t.p.x), y: Array.from(t.p.y), z: Array.from(t.edit) }, null, 1)], { type: 'application/json' }), `ME442 ${safeName(t.name)} ${stamp()}.json`); }; p.appendChild(ex); }
    }
    p.appendChild(el('hr')); this.menuCommon(p); placePop(p, anchor);
  }
  setView(v){ this.spec.view = v; if (this.viewSel) this.viewSel.value = v; viewChanged(); this.renderGrid(); this.refreshButtons(); }
  decimals(t){ if (t.def?.inc && t.def.inc < 1) return Math.max(1, Math.min(3, Math.round(-Math.log10(t.def.inc)))); if (t.role !== 'afr' && t.edit && t.edit.every(v => v === Math.round(v))) return 0; return t.role === 'afr' ? 2 : 1; }
  renderGrid(rebuild){
    const t = this.table(), grid = this.grid;
    const has = !!(t && t.p);
    this.box.classList.toggle('hidden', !has); this.msg.classList.toggle('hidden', has);
    if (!has){
      this.legend.textContent = '';
      this.msg.textContent = !t ? (App.session ? 'Waiting for table definitions…' : 'Connect to the ECU to load this table.') : `${t.name} — not read yet. ${App.session ? 'Press Read.' : 'Connect first.'}`;
      return;
    }
    const p = t.p, R = p.rows, C = p.cols;
    if (rebuild || grid._id !== t.id || grid._p !== p.x || grid.rows.length !== R + 1){
      grid.textContent = ''; grid._id = t.id; grid._p = p.x;
      const hr = grid.insertRow(); hr.appendChild(el('th', 'corner', (t.def?.in1Name || (R > 1 ? 'load' : '')) + ' \\ ' + (t.def?.in0Name || 'rpm')));
      for (let c = 0; c < C; c++) hr.appendChild(el('th', null, fmtAxis(p.x[c])));
      for (let r = R - 1; r >= 0; r--){      // highest load at the top, like a map
        const tr = grid.insertRow(); tr.appendChild(el('th', null, R > 1 ? fmtAxis(p.y[r]) : ''));
        for (let c = 0; c < C; c++){ const td = el('td'); td.dataset.k = r * C + c; tr.appendChild(td); }
      }
      this.tds = new Array(R * C); for (const td of grid.querySelectorAll('td')) this.tds[+td.dataset.k] = td;
      requestAnimationFrame(() => this.measureGrid());
    }
    this.paintCells(t);
  }
  paintCells(t){
    const p = t.p, N = p.rows * p.cols, dec = this.decimals(t), v = this.spec.view;
    let vals = t.edit, txt = null, colorOf, legend;
    if (v === 'values' || v === 'proposal'){
      if (v === 'proposal' && t.proposal) vals = t.proposal;
      let lo = Infinity, hi = -Infinity; for (let k = 0; k < N; k++){ if (vals[k] < lo) lo = vals[k]; if (vals[k] > hi) hi = vals[k]; }
      colorOf = k => rampColor(hi > lo ? (vals[k] - lo) / (hi - lo) : 0.5);
      legend = [v === 'proposal' ? (t.proposal ? 'Proposal from ' + t.propSrc + ' (outlined cells differ)' : 'No proposal for this table') : 'Values', tFmt(lo, dec), tFmt(hi, dec), 'ramp'];
    } else if (v === 'diff'){
      const base = t.backup ? t.backup.z : t.ecu; let m = 0; const d = new Float64Array(N);
      for (let k = 0; k < N; k++){ d[k] = t.edit[k] - base[k]; m = Math.max(m, Math.abs(d[k])); }
      txt = k => Math.abs(d[k]) < 1e-6 ? '·' : (d[k] > 0 ? '+' : '') + tFmt(d[k], dec);
      colorOf = k => divColor(m ? d[k] / m : 0);
      legend = [t.backup ? `Editor minus backup (${new Date(t.backup.t).toLocaleTimeString()})` : 'Editor minus last read', m ? '−' + tFmt(m, dec) : '0', m ? '+' + tFmt(m, dec) : '0', 'div'];
    } else if (v === 'coverage'){
      const tn = AT.tuner && AT.tuner.t === t ? AT.tuner : null; let m = 1;
      if (tn) for (let k = 0; k < N; k++) m = Math.max(m, tn.cov[k]);
      txt = k => tn && tn.cov[k] >= 0.5 ? Math.round(tn.cov[k]) + '' : '';
      colorOf = k => seqColor(tn ? Math.min(1, tn.cov[k] / Math.max(AT.S.minWeight * 3, m)) : 0);
      legend = [tn ? `Autotune samples per cell (min ${AT.S.minWeight} before a cell is corrected)` : 'Coverage appears once autotune runs on this table', '0', Math.round(m) + '', 'seq'];
    } else {
      const tn = AT.tuner && AT.tuner.t === t ? AT.tuner : null, pc = tn ? tn.pendingPct() : null; let m = 0;
      if (pc) for (const x of pc) if (!isNaN(x)) m = Math.max(m, Math.abs(x));
      txt = k => pc && !isNaN(pc[k]) ? (pc[k] > 0 ? '+' : '') + pc[k].toFixed(1) : '';
      colorOf = k => pc && !isNaN(pc[k]) ? divColor(m ? pc[k] / m : 0) : '#1e2024';
      legend = [tn ? 'Correction waiting in the current batch (+ = needs more fuel)' : 'Pending corrections appear once autotune runs', m ? '−' + m.toFixed(1) + '%' : '0', m ? '+' + m.toFixed(1) + '%' : '0', 'div'];
    }
    for (let k = 0; k < N; k++){
      const td = this.tds[k]; if (!td) continue;
      const bg = colorOf(k), s = txt ? txt(k) : tFmt(vals[k], dec);
      if (td._bg !== bg){ td.style.background = bg; td._bg = bg; td.classList.toggle('lightTxt', isDarkHex(bg)); }
      if (td.textContent !== s) td.textContent = s;
      td.classList.toggle('sel', this.cells.has(k));
      td.classList.toggle('mod', !!(t.ecu && t.edit[k] !== t.ecu[k]));
      td.classList.toggle('prop', !!(v === 'proposal' && t.proposal && Math.abs(t.proposal[k] - t.edit[k]) > 1e-4));
      td.title = v === 'proposal' && t.proposal ? `${tFmt(t.edit[k], dec)} → ${tFmt(t.proposal[k], dec)}` : (t.ecu ? `ECU ${tFmt(t.ecu[k], dec)}${t.backup ? ` · backup ${tFmt(t.backup.z[k], dec)}` : ''}` : '');
    }
    const [text, lo, hi, kind] = legend, g = kind === 'div' ? 'linear-gradient(90deg,#3b82f6,#3a3e45,#f97316)' : kind === 'seq' ? 'linear-gradient(90deg,#1e2024,#338ced)' : 'linear-gradient(90deg,' + RAMP.join(',') + ')';
    if (!this.lg){ this.legend.textContent = ''; this.lg = { name: el('span', 'tname'), lo: el('span', 'num'), ramp: el('span', 'ramp'), hi: el('span', 'num'), text: el('span', 'ltext'), cur: el('span', 'cur') }; this.legend.append(this.lg.name, this.lg.lo, this.lg.ramp, this.lg.hi, this.lg.text, el('span', 'spacer'), this.lg.cur); }
    if (this.lg.name.textContent !== t.name) this.lg.name.textContent = t.name;
    this.lg.lo.textContent = lo; this.lg.hi.textContent = hi; this.lg.text.textContent = text; this.lg.ramp.style.background = g;
  }
  measureGrid(){
    const t = this.table(); if (!t || !t.p || !this.tds || !this.tds[0]) return;
    const R = t.p.rows, C = t.p.cols, br = this.box.getBoundingClientRect(); if (!br.width) return;
    const ch = (this.wrap.clientHeight - 4) / (R + 1);
    this.grid.style.fontSize = Math.max(9, Math.min(13, ch * 0.55)) + 'px';
    this.cx = []; this.cy = [];
    for (let c = 0; c < C; c++){ const r = this.tds[c].getBoundingClientRect(); this.cx.push(r.left - br.left + r.width / 2); }
    for (let r = 0; r < R; r++){ const q = this.tds[r * C].getBoundingClientRect(); this.cy.push(q.top - br.top + q.height / 2); }
    const dpr = devicePixelRatio || 1; this.ov.width = Math.round(br.width * dpr); this.ov.height = Math.round(br.height * dpr); this.ov.style.width = br.width + 'px'; this.ov.style.height = br.height + 'px';
    this.trail = [];
  }
  // Live operating point + trail, drawn over the table.
  drawOverlay(){
    const t = this.table(), cv = this.ov; if (!t || !t.p || !this.cx || !this.cx.length) return;
    const ctx = cv.getContext('2d'), dpr = devicePixelRatio || 1; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    const st = App.store; if (!st || !st.n) return;
    const tc = cursorIn();
    const xc = App.idMap && App.idMap.get(t.xId), yc = App.idMap && App.idMap.get(t.p.rows > 1 ? t.yId : t.xId);
    if (!xc || !yc) return;
    const pos = (xv, yv) => { const ax = axisPos(t.p.x, xv), ay = t.p.rows > 1 ? axisPos(t.p.y, yv) : { i0: 0, i1: 0, f: 0 };
      return [this.cx[ax.i0] + (this.cx[ax.i1] - this.cx[ax.i0]) * ax.f, this.cy[ay.i0] + (this.cy[ay.i1] - this.cy[ay.i0]) * ay.f]; };
    const tEnd = tc !== null ? tc : st.tMax(), [i0, i1] = trailPoints(st, tEnd, 6);
    ctx.lineWidth = 2; ctx.lineJoin = 'round';
    let prev = null;
    for (let i = i0; i <= i1; i++){ const p = st.phys(i), q = pos(xc.buf[p], yc.buf[p]); if (!isFinite(q[0]) || !isFinite(q[1])) continue;
      if (prev){ ctx.strokeStyle = `rgba(255,255,255,${0.15 + 0.75 * (i - i0) / Math.max(1, i1 - i0)})`; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } prev = q; }
    if (!prev) return;
    ctx.beginPath(); ctx.arc(prev[0], prev[1], 7, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#0d0e10'; ctx.stroke();
    ctx.beginPath(); ctx.arc(prev[0], prev[1], 2.5, 0, Math.PI * 2); ctx.fillStyle = '#e24d8b'; ctx.fill();
    const p = st.phys(i1), xv = xc.buf[p], yv = yc.buf[p], k = this.lg && this.lg.cur;
    if (k){ const s = `${xc.name} ${fmtNum(xv, 0)} · ${yc.name} ${fmtNum(yv, 0)}${App.cursorT !== null && tc !== null ? ' (cursor)' : ''}`; if (k.textContent !== s) k.textContent = s; }
  }
  // selection & editing
  cellAt(e){ const td = e.target.closest('td'); return td && td.dataset.k !== undefined ? +td.dataset.k : null; }
  rect(a, b, C){ const r0 = Math.min(Math.floor(a / C), Math.floor(b / C)), r1 = Math.max(Math.floor(a / C), Math.floor(b / C)), c0 = Math.min(a % C, b % C), c1 = Math.max(a % C, b % C), s = new Set(); for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) s.add(r * C + c); return s; }
  bbox(){ const C = this.table().p.cols; let r0 = 1e9, r1 = -1, c0 = 1e9, c1 = -1; for (const k of this.cells){ const r = Math.floor(k / C), c = k % C; r0 = Math.min(r0, r); r1 = Math.max(r1, r); c0 = Math.min(c0, c); c1 = Math.max(c1, c); } return { r0, r1, c0, c1 }; }
  edit(fn){
    const t = this.table(); if (!t || !t.p || !this.cells.size) return toast('Select cells first (drag across the table).');
    t.undo.push(Float32Array.from(t.edit)); if (t.undo.length > 100) t.undo.shift(); t.redo = [];
    const b = boundsFor(t); fn(t);
    for (let k = 0; k < t.edit.length; k++){ let v = Math.round(t.edit[k] * 1000) / 1000; if (b) v = Math.max(b[0], Math.min(b[1], v)); t.edit[k] = v; }
    UI.renderGrid(); UI.refreshButtons();
  }
  step(sign){ const st = parseFloat(this.stepIn ? this.stepIn.value : 1) || 1; this.edit(t => { for (const k of this.cells) t.edit[k] = t.role === 'ign' ? t.edit[k] + sign * st : t.edit[k] * (1 + sign * st / 100); }); }
  setValue(){ const v = parseFloat(this.setIn ? this.setIn.value : ''); if (!isFinite(v)) return toast('Type a value first.'); this.edit(t => { for (const k of this.cells) t.edit[k] = v; }); }
  interp(){ this.edit(t => { const p = t.p, C = p.cols, { r0, r1, c0, c1 } = this.bbox(), z = t.edit;
    const fx = c => c1 > c0 ? (p.x[c] - p.x[c0]) / (p.x[c1] - p.x[c0]) : 0, fy = r => r1 > r0 ? (p.y[r] - p.y[r0]) / (p.y[r1] - p.y[r0]) : 0;
    const a = z[r0*C+c0], b = z[r0*C+c1], c = z[r1*C+c0], d = z[r1*C+c1];
    for (const k of this.cells){ const r = Math.floor(k / C), cc = k % C, u = fx(cc), w = fy(r); z[k] = (a*(1-u) + b*u) * (1-w) + (c*(1-u) + d*u) * w; } }); }
  smooth(){ this.edit(t => { const p = t.p, C = p.cols, R = p.rows, src = Float32Array.from(t.edit);
    for (const k of this.cells){ const r = Math.floor(k / C), c = k % C; let s = src[k] * 2, n = 2;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++){ if (!dr && !dc) continue; const rr = r + dr, cc = c + dc; if (rr < 0 || cc < 0 || rr >= R || cc >= C) continue; const w = dr && dc ? 0.5 : 1; s += src[rr*C+cc] * w; n += w; }
      t.edit[k] = s / n; } }); }
  undo(){ const t = this.table(); if (!t || !t.undo.length) return; t.redo.push(Float32Array.from(t.edit)); t.edit = t.undo.pop(); UI.renderGrid(); UI.refreshButtons(); }
  redo(){ const t = this.table(); if (!t || !t.redo.length) return; t.undo.push(Float32Array.from(t.edit)); t.edit = t.redo.pop(); UI.renderGrid(); UI.refreshButtons(); }
  accept(all){
    const t = this.table(); if (!t || !t.proposal) return;
    const ks = all ? [...Array(t.edit.length).keys()] : [...this.cells]; if (!ks.length) return toast('Select the cells to accept.');
    t.undo.push(Float32Array.from(t.edit)); t.redo = []; let n = 0;
    for (const k of ks) if (t.edit[k] !== t.proposal[k]){ if (t.role === 'ign' && t.proposal[k] > t.edit[k]) continue; t.edit[k] = t.proposal[k]; n++; }   // ignition: retard only
    if (all) t.proposal = null;
    logAct(`Accepted ${n} proposed cells into "${t.name}" (editor only — not written yet).`);
    this.setView('values'); UI.refreshButtons();
  }
  refreshButtons(){
    const t = this.table(), conn = !!(App.session && App.session.kind !== 'replay');
    const dirty = !!(t && t.ecu && t.edit && t.edit.some((v, i) => v !== t.ecu[i]));
    if (this.readBtn) this.readBtn.disabled = !(t && conn);
    if (!this.tools) return;
    this.bWrite.disabled = !(t && TX.armed && t.blob && t.backup && dirty && conn);
    this.bWrite.title = !TX.armed ? 'Arm writes first (toolbar)' : !t?.blob ? 'Read this table from the ECU first' : !dirty ? 'No edits to write' : 'Write edited values to ECU RAM, then read back and verify';
    this.bRevert.disabled = !dirty; this.bRestore.disabled = !(t && t.backup);
    for (const b of [this.bAccS, this.bAccA, this.bDisc]){ b.disabled = !(t && t.proposal); b.classList.toggle('hidden', !(t && t.proposal)); }
  }
  wireGrid(){
    let dragging = false;
    this.grid.addEventListener('mousedown', e => {
      const k = this.cellAt(e), t = this.table(); if (k === null || !t || !Settings.editMode) return; e.preventDefault();
      if (e.ctrlKey || e.metaKey){ this.cells.has(k) ? this.cells.delete(k) : this.cells.add(k); this.anchor = k; }
      else if (e.shiftKey && this.anchor !== null) this.cells = this.rect(this.anchor, k, t.p.cols);
      else { this.anchor = k; this.cells = new Set([k]); dragging = true; }
      this.renderGrid(); this.wrap.focus({ preventScroll: true });
    });
    this.grid.addEventListener('mouseover', e => { if (!dragging) return; const k = this.cellAt(e), t = this.table(); if (k === null || !t) return; this.cells = this.rect(this.anchor, k, t.p.cols); this.renderGrid(); });
    document.addEventListener('mouseup', () => { dragging = false; });
    this.wrap.addEventListener('keydown', e => {
      const t = this.table(); if (!t || !t.p) return;
      const C = t.p.cols, R = t.p.rows, k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'z'){ e.preventDefault(); this.undo(); return; }
      if ((e.ctrlKey || e.metaKey) && k === 'y'){ e.preventDefault(); this.redo(); return; }
      if ((e.ctrlKey || e.metaKey) && k === 'a'){ e.preventDefault(); this.cells = new Set([...Array(R * C).keys()]); this.renderGrid(); return; }
      if (e.key === 'Escape'){ this.cells.clear(); this.renderGrid(); return; }
      if (!this.spec.edit) return;
      if (e.key === '+' || e.key === '='){ e.preventDefault(); this.step(1); return; }
      if (e.key === '-' || e.key === '_'){ e.preventDefault(); this.step(-1); return; }
      const mv = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [1, 0], ArrowDown: [-1, 0] }[e.key];   // up = higher load row
      if (mv){ e.preventDefault(); const a = this.anchor ?? 0, cur = e.shiftKey && this.cells.size ? (this._end ?? a) : a;
        const r = Math.max(0, Math.min(R - 1, Math.floor(cur / C) + mv[0])), c = Math.max(0, Math.min(C - 1, cur % C + mv[1])), kk = r * C + c;
        if (e.shiftKey){ this._end = kk; this.cells = this.rect(a, kk, C); } else { this.anchor = kk; this._end = kk; this.cells = new Set([kk]); }
        this.renderGrid(); return; }
      if (/^[0-9.]$/.test(e.key) && this.setIn){ this.setIn.value = e.key; this.setIn.focus(); e.preventDefault(); }
    });
  }
  onStore(){ this.buildHead(); }
  draw(){ this.drawOverlay(); }
}
panelTypes.table = TablePanel;
async function pickTable(){
  const names = [...Tables.values()].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  if (!names.length){ toast('No table definitions yet — connect to the ECU first.', true); return null; }
  return new Promise(res => {
    const box = el('div'), inp = el('input'), list = el('div'); inp.type = 'search'; inp.placeholder = 'Search tables…'; inp.style.width = '100%'; list.style.cssText = 'max-height:52vh;overflow:auto;margin-top:8px';
    const render = () => { list.textContent = ''; const q = inp.value.toLowerCase();
      for (const t of names.filter(t => t.name.toLowerCase().includes(q) || String(t.id) === q)){ const b = el('button', 'mi', `${t.name}  ·  ${t.def ? t.def.rows + '×' + t.def.cols : ''}  ·  ID ${t.id}${t.map2 ? ' · map 2' : ''}`);
        b.style.cssText = 'display:block;width:100%;text-align:left;border:none;background:none;padding:4px 6px'; b.onclick = () => { $('modal')._resolve = null; closeModal(); res(t.id); }; list.appendChild(b); } };
    inp.oninput = render; box.append(inp, list); openModal('Choose a table', box, []); $('modal')._resolve = res; render(); setTimeout(() => inp.focus(), 0);
  });
}

/* ── Tuning panel: writes, burn, autotune, ignition helper, tables, activity ─ */
class TunePanel extends Panel {
  constructor(spec){ super(spec); this.inner = el('div', 'tune'); this.body.appendChild(this.inner); this.build(); }
  addChannel(){}
  buildHead(){ this.headCommon([]); }
  build(){
    this.buildHead();
    const box = this.inner; box.textContent = '';
    const sec = (title, extra) => { const s = el('div', 'tsec'), h = el('h3', null, title); if (extra) h.appendChild(extra); s.appendChild(h); box.appendChild(s); return s; };
    // Writes
    const w = sec('ECU writes');
    const r1 = el('div', 'row'); this.bArm = el('button', 'armbig'); this.bArm.onclick = doArm; this.bBurn = el('button', 'danger', 'Burn to flash'); this.bBurn.onclick = doBurn;
    r1.append(this.bArm, this.bBurn); w.appendChild(r1);
    const r2 = el('div', 'row'); const bRead = el('button', null, 'Read VE / IGN / AFR'); bRead.onclick = async () => { for (const r of ['ve', 'ign', 'afr']){ const t = roleTable(r); if (t) await doReadTable(t); } };
    const bDefs = el('button', 'ghost', 'Load definitions…'); bDefs.title = 'Load a .mefw / .mecal / DEF .xml to override the built-in v62 definitions';
    const fi = el('input'); fi.type = 'file'; fi.accept = '.mefw,.mecal,.xml'; fi.className = 'hidden'; fi.onchange = e => { const f = e.target.files[0]; if (f) loadDefsFile(f); e.target.value = ''; }; bDefs.onclick = () => fi.click();
    const bScan = el('button', 'ghost', 'Scan…'); bScan.onclick = doScan;
    r2.append(bRead, bDefs, bScan, fi); w.appendChild(r2);
    this.defNote = el('div', 'note'); w.appendChild(this.defNote);
    // Autotune
    this.badge = el('span', 'badge', 'idle');
    const a = sec('VE autotune', this.badge);
    const seg = el('div', 'seg'); seg.style.display = 'flex'; this.modeBtns = [];
    for (const [m, l] of [['live', 'Live'], ['log', 'From log']]){ const b = el('button', AT.mode === m ? 'sel' : '', l); b.style.flex = '1'; b.onclick = () => { if (AT.running) return toast('Stop autotune first.'); AT.mode = m; this.refreshAT(); }; seg.appendChild(b); this.modeBtns.push([m, b]); }
    a.appendChild(seg);
    this.liveBox = el('div'); const r3 = el('div', 'row'); r3.style.marginTop = '6px';
    this.bStart = el('button', 'primary', 'Start autotune'); this.bStart.style.flex = '1'; this.bStart.onclick = () => AT.running ? AT.stop() : AT.start();
    const bReset = el('button', null, 'Reset data'); bReset.title = 'Clear the accumulated corrections'; bReset.onclick = () => { if (AT.running){ AT.tuner = new VeTuner(AT.tuner.t, AT.S); } else AT.tuner = null; UI.refreshAT(); UI.renderGrid(); };
    r3.append(this.bStart, bReset); this.liveBox.appendChild(r3); a.appendChild(this.liveBox);
    this.logBox = el('div', 'hidden'); const r4 = el('div', 'row'); r4.style.marginTop = '6px';
    const bLog = el('button', 'primary', 'Open a dashboard log (CSV)…'); bLog.style.flex = '1';
    const fl = el('input'); fl.type = 'file'; fl.accept = '.csv'; fl.className = 'hidden'; fl.onchange = async e => { const f = e.target.files[0]; if (f) AT.runLog(await f.text(), f.name); e.target.value = ''; };
    bLog.onclick = () => fl.click(); r4.append(bLog, fl); this.logBox.appendChild(r4);
    this.logBox.appendChild(el('div', 'note', 'Computes corrections from a recorded log and shows them in the VE table\'s Proposal view. Use a log recorded with the VE table that is in the ECU now.'));
    a.appendChild(this.logBox);
    this.hint = el('div', 'note'); a.appendChild(this.hint);
    this.state = el('div', 'bigstate'); a.appendChild(this.state);
    this.stat = el('div', 'atstat'); a.appendChild(this.stat);
    const det = el('details'), sum = el('summary', null, 'Filters and limits'); det.appendChild(sum); this.settings = el('div'); det.appendChild(this.settings); a.appendChild(det);
    this.buildSettings();
    // Ignition helper
    const g = sec('Ignition helper');
    g.appendChild(el('div', 'note', 'Never advances timing. Proposes a load-based cap; you approve the cells.'));
    const fld = (label, val, step) => { const f = el('label', 'field'), i = el('input'); i.type = 'number'; i.value = val; i.step = step; f.append(el('span', null, label), i); g.appendChild(f); return i; };
    this.igTaper = fld('Cap starts at load', 100, 5); this.igStart = fld('Max advance at that load (°)', 20, 0.5); this.igTarget = fld('Max advance at 200 load (°)', 12, 0.5);
    const r5 = el('div', 'row'); r5.style.marginTop = '6px';
    const bCap = el('button', null, 'Propose boost cap'), bKn = el('button', null, 'Knock retard'); bCap.style.flex = bKn.style.flex = '1';
    this.igNote = el('div', 'note');
    bCap.onclick = () => { const t = roleTable('ign'); if (!t || !t.p) return toast('Read the ignition table first.', true);
      const r = igCapProposal(t, +this.igTaper.value, +this.igStart.value, +this.igTarget.value);
      if (!r.n){ this.igNote.textContent = 'Every cell is already at or below that cap — nothing to propose.'; return; }
      t.proposal = r.z; t.propSrc = 'boost timing cap'; this.igNote.textContent = `${r.n} cells would be retarded (largest cut ${r.maxCut.toFixed(1)}°). Review in the ignition table's Proposal view, then accept.`;
      logAct(`Ignition cap proposal: ${r.n} cells, max −${r.maxCut.toFixed(1)}°.`); UI.select(t.id, 'proposal'); };
    bKn.onclick = () => { const t = roleTable('ign'); if (!t || !t.p) return toast('Read the ignition table first.', true);
      if (!Live.has(708)){ this.igNote.textContent = 'The live stream has no knock counter (Knock Events Count), so no knock proposals.'; return; }
      if (!AT.knock || !AT.knock.some(v => v > 0)){ this.igNote.textContent = 'No knock events recorded since connecting.'; return; }
      const r = igKnockProposal(t, AT.knock); t.proposal = r.z; t.propSrc = 'knock events'; this.igNote.textContent = `${r.n} cells with knock events: proposed −1° per event (max −4°).`; UI.select(t.id, 'proposal'); };
    r5.append(bCap, bKn); g.append(r5, this.igNote);
    // Tables
    this.tcount = el('span', 'dim');
    const tl = sec('Tables', this.tcount); this.tlist = el('div', 'tlist'); tl.appendChild(this.tlist);
    // Activity
    const clr = el('button', 'ghost', 'clear'); clr.onclick = () => { App.act = []; this.renderLog(); };
    const ac = sec('Activity', clr); this.log = el('div', 'log'); ac.appendChild(this.log);
    this.refresh(); this.renderList(); this.renderLog();
  }
  buildSettings(){
    const box = this.settings; box.textContent = '';
    for (const [key, label, step] of AT_FIELDS){
      const f = el('label', 'field'), i = el('input'); f.appendChild(el('span', null, label));
      if (step === 'bool'){ i.type = 'checkbox'; i.checked = !!AT.S[key]; } else { i.type = 'number'; i.step = step; i.value = AT.S[key]; }
      i.onchange = () => { AT.S[key] = step === 'bool' ? i.checked : parseFloat(i.value); if (AT.tuner) AT.tuner.S[key] = AT.S[key]; AT.save(); if (key === 'boost' && i.checked) logAct('Boost cells enabled for autotune. Watch the wideband.', 'w'); };
      f.appendChild(i); box.appendChild(f);
    }
    const rs = el('button', 'ghost', 'Restore defaults'); rs.onclick = () => { const w = AT.S.wbOk; AT.S = Object.assign({}, AT_DEFAULTS, { wbOk: w }); AT.save(); this.buildSettings(); }; box.appendChild(rs);
  }
  refresh(){
    const n = [...Tables.values()].filter(t => t.ramDirty).length;
    this.bArm.classList.toggle('on', TX.armed); this.bArm.textContent = TX.armed ? '⚠ WRITES ARMED — click to lock' : '🔒 Writes locked — click to arm';
    this.bBurn.disabled = !(TX.armed && n && App.session); this.bBurn.textContent = n ? `Burn to flash (${n})` : 'Burn to flash';
    this.defNote.textContent = Defs.data ? `Definitions: ${Defs.source === 'builtin' ? 'built-in ME442-V2B-PNP v62' : Defs.file} · ${Defs.data.tables.length} tables. Map 2 tables are listed but not used by default.` : 'Definitions load when the ECU connects (built in for ME442-V2B-PNP v62).';
    this.refreshAT();
  }
  refreshAT(){
    const live = AT.mode === 'live';
    for (const [m, b] of this.modeBtns) b.classList.toggle('sel', m === AT.mode);
    this.liveBox.classList.toggle('hidden', !live); this.logBox.classList.toggle('hidden', live);
    this.bStart.textContent = AT.running ? 'Stop autotune' : 'Start autotune'; this.bStart.className = AT.running ? 'danger' : 'primary';
    this.state.className = 'bigstate' + (AT.running ? (AT.writing ? ' run' : ' prop') : '');
    this.state.textContent = AT.running ? (AT.writing ? 'RUNNING — writing to ECU RAM' : 'RUNNING — building a proposal') : (AT.tuner ? 'Stopped' : 'Not running');
    this.badge.textContent = AT.running ? (AT.writing ? 'live' : 'proposal') : 'idle'; this.badge.className = 'badge' + (AT.running ? (AT.writing ? ' bad' : ' ok') : '');
    this.hint.textContent = TX.armed ? 'Writes are armed: each batch is written to ECU RAM and verified. Burn to flash when happy.' : 'Writes are locked: autotune builds a proposal you review in the VE table (Proposal view).';
    const box = this.stat; box.textContent = ''; const tn = AT.tuner; if (!tn) return;
    const s = tn.stats, add = (k, v) => box.append(el('span', null, k), el('b', null, v));
    if (AT.logInfo && !AT.running && AT.mode === 'log') add('Log', AT.logInfo.name);
    add('Samples', s.samples.toLocaleString()); add('Used', `${s.used.toLocaleString()} (${s.samples ? Math.round(s.used / s.samples * 100) : 0}%)`);
    add('Cells with data', String(Array.from(tn.cov).filter(v => v >= AT.S.minWeight).length)); add('Batches written', String(s.batches)); add('Cell updates', String(s.cellsChanged));
    if (s.downweighted) add('Outliers down-weighted', s.downweighted.toLocaleString());
    for (const [k, v] of Object.entries(s.rej).sort((a, b) => b[1] - a[1]).slice(0, 4)) add('Skipped: ' + k, v.toLocaleString());
  }
  renderList(){
    const box = this.tlist; if (!box) return; box.textContent = '';
    const list = [...Tables.values()].sort((a, b) => (b.role ? 1 : 0) - (a.role ? 1 : 0) || (a.role || '').localeCompare(b.role || '') || a.name.localeCompare(b.name, undefined, { numeric: true }));
    this.tcount.textContent = list.length ? ' ' + list.length : '';
    if (!list.length){ box.appendChild(el('div', 'note', 'No tables yet — connect to the ECU.')); return; }
    for (const t of list){
      const it = el('div', 'titem');
      it.appendChild(t.role ? el('span', 'role ' + t.role, ROLE_LABEL[t.role]) : el('span', 'role', '·'));
      const nm = el('span', 'nm', t.name); nm.title = `${t.name} · ID ${t.id}`; it.appendChild(nm);
      it.appendChild(el('span', 'meta', [t.map2 ? 'map 2' : '', t.p ? `${t.p.rows}×${t.p.cols}` : (t.def ? `${t.def.rows}×${t.def.cols}` : ''), t.blob ? '✓' : '', t.ramDirty ? '•RAM' : ''].filter(Boolean).join(' ')));
      it.onclick = () => UI.select(t.id); box.appendChild(it);
    }
  }
  renderLog(){
    const box = this.log; if (!box) return; box.textContent = '';
    for (const a of App.act.slice(-150)) box.appendChild(el('div', a.cls, `${a.t}  ${a.msg}`));
    box.scrollTop = box.scrollHeight;
  }
}
panelTypes.tune = TunePanel;

/* ═══════════════════════════════════════════════════════════════════════════
   Derived channels — computed per sample, in order, from the ECU channels (and earlier derived ones).
   calc(g, t, S): g(name) reads this sample's value (ECU units), t is the sample time, S is the channel's own state.
   '@speed' is whichever vehicle-speed channel the ECU sends (km/h, glitch-filtered before anything reads it).
   ═══════════════════════════════════════════════════════════════════════════ */
const SPEED_NAMES = ['VSS Speed', 'VSS Speed - Driven', 'Vehicle Speed'];
const GEARBOXES = {
  nb6: { label: 'NB2 6-speed', ratios: [3.760, 2.269, 1.646, 1.257, 1.000, 0.843], final: 3.909 },
  nb5: { label: 'NB 5-speed', ratios: [3.136, 1.888, 1.330, 1.000, 0.814], final: 4.300 },
};
const DERIVED = [
  { name: 'Boost (gauge)', kind: 'press', needs: ['MAP'], calc: g => g('MAP') - (isFinite(g('Baro')) && g('Baro') > 60 ? g('Baro') : 101.325) },
  { name: 'AFR Error', kind: 'afrerr', needs: ['Int. WB AFR', 'Inj. Target AFR'], calc: g => g('Int. WB AFR') - g('Inj. Target AFR') },
  // Number of markers dropped so far (M key). It is a column in every log, so markers survive into the CSV:
  // reopening a log turns each step up of this column back into a marker.
  { name: 'Marker', kind: 'count', needs: [], calc: (g, t, S) => { const A = App.markAll; S.k = S.k || 0; while (S.k < A.length && A[S.k] <= t) S.k++; return S.k; } },
  // Gear from the rpm / speed ratio (the ECU's own gear channel is unreliable): see gearCalc.
  { name: 'Gear (calc)', kind: 'gear', needs: ['RPM', '@speed'], calc: (g, t, S) => gearCalc(g('RPM'), g('@speed'), t, S) },
  // Longitudinal acceleration: least-squares slope of the filtered speed over the last 0.8 s.
  { name: 'Accel', kind: 'accel', needs: ['@speed'], calc: (g, t, S) => {
      const v = g('@speed'); if (!isFinite(v)) return NaN;
      const q = S.q || (S.q = []); q.push(t, v); while (q.length > 4 && t - q[0] > 0.8) q.splice(0, 2);
      const n = q.length / 2; if (n < 3) return 0;
      let st = 0, sv = 0; for (let i = 0; i < q.length; i += 2){ st += q[i]; sv += q[i + 1]; } st /= n; sv /= n;
      let num = 0, den = 0; for (let i = 0; i < q.length; i += 2){ const dt = q[i] - st; num += dt * (q[i + 1] - sv); den += dt * dt; }
      return den > 0 ? num / den / 3.6 / 9.80665 : 0; } },
  // Road-load power at the wheels: F = m·a + aero + rolling, P = F·v (kW). Only while in gear and moving.
  { name: 'Power (est.)', kind: 'power', needs: ['@speed', 'Accel', 'Gear (calc)'], calc: g => {
      const v = g('@speed') / 3.6, a = g('Accel') * 9.80665, V = Settings.vehicle, m = (V.massLb || 2550) * 0.45359;
      if (!(g('Gear (calc)') > 0) || !(v > 2.5) || !isFinite(a)) return 0;
      const F = m * a + 0.5 * 1.204 * (V.cda || 0.62) * v * v + (V.crr ?? 0.015) * m * 9.80665;
      return Math.max(0, F * v / 1000); } },
  // Torque at the engine speed that produces that power (how chassis dynos report it), N·m.
  { name: 'Torque (est.)', kind: 'torque', needs: ['RPM', 'Power (est.)'], calc: g => { const rpm = g('RPM'), p = g('Power (est.)'); return rpm > 900 && p > 0 ? p * 1000 / (rpm * Math.PI / 30) : 0; } },
];
function derivedKind(n){ const D = DERIVED.find(d => d.name === n); if (D) return D.kind; const m = (Settings.math || []).find(m => m.name === n); return m ? m.kind || 'other' : null; }

/* ── Vehicle speed glitch filter: the VSS input sometimes reads hundreds of mph for a sample ──
   Rejected: above the speed limit in Settings › Vehicle, or a jump no car can make (> ~1.7 g). A value that
   stays "impossible" but in range for 1 s is accepted (e.g. after a sensor dropout). */
function speedFilter(v, t, S){
  const max = (Settings.vehicle.speedMax || 160) / 0.6213712;
  if (!isFinite(v)) return isFinite(S.last) && t - S.lastT < 1 ? S.last : v;
  let ok = v >= 0 && v <= max;
  if (ok && isFinite(S.last) && t > S.lastT && Math.abs(v - S.last) > 60 * Math.max(t - S.lastT, 0.05) + 4) ok = false;
  if (ok || (v >= 0 && v <= max && isFinite(S.bad) && t - S.bad > 1)){ S.last = v; S.lastT = t; S.bad = NaN; return v; }
  if (!isFinite(S.bad)) S.bad = t;
  return isFinite(S.last) ? S.last : NaN;
}

/* ── Gear ──
   rpm per km/h in each gear = ratio × final drive × (1000/60) / tyre circumference. The table comes from the gearbox
   chosen in Settings › Vehicle, or is auto-detected: every steady, clutch-engaged sample adds its rpm/speed ratio to
   a histogram, and the gearbox (NB2 6-speed or NB 5-speed, or the custom one) and a scale factor (tyre wear, size or
   final-drive differences) that best explain the clusters are chosen. A gear is shown once its ratio has matched for
   0.15 s (after 0.3 s of steady ratio); with the clutch in or in neutral the last gear is held for 2 s, then 0 (N). Below 6 km/h it is 0. */
const GearLearn = { hist: new Float64Array(240), total: 0, since: 0, lo: Math.log(12), hi: Math.log(320) };
function tyreKpm(){   // engine-side rpm per km/h per unit of overall ratio
  const m = String(Settings.vehicle.tyre || '').match(/(\d{3})\s*\/\s*(\d{2})\s*Z?R\s*(\d{2})/i);
  const dmm = m ? 2 * +m[1] * +m[2] / 100 + +m[3] * 25.4 : 590.9;
  return 1000 / 60 / (Math.PI * dmm / 1000);
}
function gearboxCandidates(){
  const V = Settings.vehicle;
  if (V.gearbox === 'custom'){ const r = String(V.ratios || '').split(/[\s,;]+/).map(Number).filter(x => x > 0.3 && x < 8);
    if (r.length >= 2 && V.final > 1) return [{ key: 'custom', label: 'Custom', ratios: r, final: +V.final }]; }
  if (GEARBOXES[V.gearbox]) return [Object.assign({ key: V.gearbox }, GEARBOXES[V.gearbox])];
  return Object.entries(GEARBOXES).map(([key, b]) => Object.assign({ key }, b));
}
function gearCenters(){
  const cands = gearboxCandidates(), cal = Settings.vehicle.cal || {}, k = tyreKpm();
  const box = cands.find(b => b.key === cal.box) || cands[0], s = cal.box === box.key && cal.scale > 0.8 && cal.scale < 1.25 ? cal.scale : 1;
  const key = box.key + '|' + s + '|' + k;
  if (gearCenters.key !== key){ gearCenters.key = key; gearCenters.val = { box, scale: s, c: box.ratios.map(r => r * box.final * k * s) }; }
  return gearCenters.val;
}
function gearLearnAdd(r){
  const L = GearLearn, b = Math.floor((Math.log(r) - L.lo) / (L.hi - L.lo) * L.hist.length);
  if (b < 0 || b >= L.hist.length || App.rebuilding) return;   // a rebuild replays data already learned from
  L.hist[b]++; L.total++; L.since++;
  if (L.since >= (L.total < 400 ? 100 : 300)){ L.since = 0; gearRecalibrate(); }
}
function gearRecalibrate(){
  const L = GearLearn, H = L.hist, N = H.length, w = (L.hi - L.lo) / N, k = tyreKpm();
  const mass = lr => { let m = 0; const a = Math.floor((lr - 0.03 - L.lo) / w), z = Math.floor((lr + 0.03 - L.lo) / w); for (let i = Math.max(0, a); i <= Math.min(N - 1, z); i++) m += H[i]; return m; };
  let best = null;
  for (const box of gearboxCandidates()){
    for (let s = 0.85; s <= 1.18; s += 0.004){
      let m = 0; for (const r of box.ratios) m += mass(Math.log(r * box.final * k * s));
      const score = m / L.total - 0.01 * box.ratios.length;
      if (!best || score > best.score) best = { score, box: box.key, scale: +s.toFixed(3) };
    }
  }
  if (!best) return;
  const cal = Settings.vehicle.cal || {};
  if (cal.box !== best.box || Math.abs((cal.scale || 1) - best.scale) > 0.006){ Settings.vehicle.cal = { box: best.box, scale: best.scale, n: L.total }; saveSettings();
    clearTimeout(gearRecalibrate.timer); gearRecalibrate.timer = setTimeout(() => { gearCenters.key = null; rebuildDerived(); }, 50); }   // re-label what is already on screen
  else Settings.vehicle.cal.n = L.total;
}
function gearCalc(rpm, v, t, S){
  if (S.gear === undefined){ S.gear = 0; S.okT = -1e9; S.cand = null; S.candT = 0; S.q = []; }
  const take = (gr, hold) => { if (gr === S.gear){ S.okT = t; S.cand = null; return; }
    if (S.cand !== gr){ S.cand = gr; S.candT = t; } else if (t - S.candT >= hold){ S.gear = gr; S.okT = t; S.cand = null; } };
  if (!isFinite(v) || !isFinite(rpm)) return S.gear;
  if (v < 6){ take(0, 0.5); return S.gear; }
  const r = rpm / v, q = S.q; q.push(t, r); while (q.length > 4 && t - q[0] > 0.3) q.splice(0, 2);
  let mn = Infinity, mx = -Infinity; for (let i = 1; i < q.length; i += 2){ if (q[i] < mn) mn = q[i]; if (q[i] > mx) mx = q[i]; }
  const steady = q.length >= 6 && mx / mn < 1.035 && v > 12 && rpm > 1150;
  if (steady) gearLearnAdd(r);
  const G = gearCenters(); let gi = -1, err = Infinity;
  G.c.forEach((c, i) => { const e = Math.abs(Math.log(r / c)); if (e < err){ err = e; gi = i; } });
  if (steady && err < 0.06) take(gi + 1, 0.15);
  else if (err < 0.04 && gi + 1 === S.gear) S.okT = t;     // still matching the gear we're in
  else if (t - S.okT > 2) take(0, 0);                       // clutch in / neutral for a while
  return S.gear;
}

/* ── Maths channels (Edit ▾ › Maths channels): user expressions, e.g. avg([Int. WB AFR], 10) ──
   [Channel name] reads a channel; functions: avg(x, n) window average, ema(x, s) exponential (time constant s),
   deriv(x) per second, integ(x) time integral, delay(x, n) n samples ago, abs min max sqrt pow log exp round floor
   ceil clamp(x, lo, hi) iff(cond, a, b); operators + - * / % ( ) < > <= >= == != && || ?: and t (time, s). */
const MATH_FN = {
  abs: Math.abs, min: Math.min, max: Math.max, sqrt: Math.sqrt, pow: Math.pow, log: Math.log, exp: Math.exp, round: Math.round,
  floor: Math.floor, ceil: Math.ceil, clamp: (x, a, b) => Math.min(b, Math.max(a, x)), iff: (c, a, b) => c ? a : b, PI: Math.PI,
  avg: (S, k, x, n) => { const s = S.m[k] || (S.m[k] = { q: [], sum: 0, cnt: 0 }); n = Math.max(1, Math.min(2000, Math.round(n) || 1));
    if (isFinite(x)){ s.q.push(x); s.sum += x; } else s.q.push(NaN); while (s.q.length > n){ const o = s.q.shift(); if (isFinite(o)) s.sum -= o; }
    let c = 0; for (const v of s.q) if (isFinite(v)) c++; if (++s.cnt % 4096 === 0){ s.sum = 0; for (const v of s.q) if (isFinite(v)) s.sum += v; } return c ? s.sum / c : NaN; },
  ema: (S, k, x, tau) => { const s = S.m[k] || (S.m[k] = { y: NaN, t: NaN }); if (!isFinite(x)) return s.y;
    if (!isFinite(s.y)) s.y = x; else { const a = 1 - Math.exp(-Math.max(0, S.t - s.t) / Math.max(0.01, tau || 0.5)); s.y += a * (x - s.y); } s.t = S.t; return s.y; },
  deriv: (S, k, x) => { const s = S.m[k] || (S.m[k] = { x: NaN, t: NaN, d: 0 }); if (isFinite(x) && isFinite(s.x) && S.t > s.t) s.d = (x - s.x) / (S.t - s.t); if (isFinite(x)){ s.x = x; s.t = S.t; } return s.d; },
  integ: (S, k, x) => { const s = S.m[k] || (S.m[k] = { y: 0, t: NaN }); if (isFinite(x) && isFinite(s.t)) s.y += x * (S.t - s.t); s.t = S.t; return s.y; },
  delay: (S, k, x, n) => { const s = S.m[k] || (S.m[k] = []); s.push(x); n = Math.max(1, Math.min(2000, Math.round(n) || 1)); while (s.length > n + 1) s.shift(); return s.length > n ? s[0] : NaN; },
};
const MATH_STATEFUL = ['avg', 'ema', 'deriv', 'integ', 'delay'];
function compileMath(expr){
  const refs = []; let js = String(expr || '').replace(/\[([^\]]+)\]/g, (m, n) => { n = n.trim(); refs.push(n); return 'g(' + JSON.stringify(n) + ')'; });
  const bare = js.replace(/g\("(?:[^"\\]|\\.)*"\)/g, '0');
  if (!bare.trim()) throw new Error('Empty expression');
  if (/[^\w\s.+\-*\/%(),<>=!&|?:]/.test(bare)) throw new Error('Unexpected character: ' + bare.match(/[^\w\s.+\-*\/%(),<>=!&|?:]/)[0]);
  if (/(^|[^=<>!])=($|[^=])/.test(bare)) throw new Error('Use == to compare (single = is not allowed)');
  for (const w of bare.match(/[A-Za-z_]\w*/g) || []) if (!(w in MATH_FN) && w !== 't') throw new Error(`Unknown name "${w}" — put channel names in [brackets]`);
  let k = 0; js = js.replace(/\b(avg|ema|deriv|integ|delay)\s*\(/g, (m, f) => `${f}(S,${k++},`);
  const names = Object.keys(MATH_FN), fn = new Function('g', 't', 'S', ...names, '"use strict"; return (' + js + ');'), impl = names.map(n => MATH_FN[n]);
  fn(() => 1, 0, { m: [], t: 0 }, ...impl);   // throws now on a syntax slip
  return { refs, calc: (g, t, S) => { if (!S.m) S.m = []; S.t = t; const v = +fn(g, t, S, ...impl); return isFinite(v) ? v : NaN; } };
}
function mathDerived(){
  const out = [];
  for (const m of Settings.math || []){ if (!m || !m.name || !m.expr) continue;
    try { const c = compileMath(m.expr); out.push({ name: m.name, kind: m.kind || 'other', uh: m.unit || '', needs: c.refs, calc: c.calc, math: true }); } catch(e){} }
  return out;
}

function planDerived(defs){
  const idx = new Map(defs.map((d, i) => [d.name, i])), spd = SPEED_NAMES.find(n => idx.has(n));
  if (spd) idx.set('@speed', idx.get(spd));
  const add = [];
  for (const D of DERIVED.concat(mathDerived())){
    if (idx.has(D.name) || !D.needs.every(n => idx.has(n))) continue;
    idx.set(D.name, defs.length + add.length); add.push(D);
  }
  const spIdx = spd ? idx.get(spd) : -1;
  if (!add.length && spIdx < 0) return { defs, fill: null };
  const base = defs.length, all = defs.concat(add.map(D => ({ name: D.name, id: null, type: 0, kind: D.kind, uh: D.uh, derived: true })));
  const states = add.map(() => ({})), spS = {};
  let out = null; const g = n => { const i = idx.get(n); return i === undefined ? NaN : out[i]; };
  return { defs: all, fill: (vals, o, t) => {
    out = o; for (let k = 0; k < base; k++) o[k] = vals[k];
    if (spIdx >= 0) o[spIdx] = speedFilter(vals[spIdx], t, spS);
    for (let k = 0; k < add.length; k++){ let v; try { v = add[k].calc(g, t, states[k]); } catch(e){ v = NaN; } o[base + k] = v; }
    return o; } };
}

/* ═══════════════════════════════════════════════════════════════════════════
   Markers (M): vertical lines on every time plot; saved in logs via the Marker column
   ═══════════════════════════════════════════════════════════════════════════ */
App.markers = []; App.markAll = [];   // markAll: every marker this session has written into the Marker column (never cleared from screen)
function markersChanged(){ App.styleRev = (App.styleRev || 0) + 1; App.dirty = true; }
function addMarker(){
  const st = App.store; if (!st || !st.n){ toast('Nothing to mark yet — connect or open a log first.'); return; }
  const fromLog = App.source === 'log';
  const t = fromLog ? (App.cursorT !== null && App.cursorT !== undefined ? App.cursorT : viewRange()[1]) : st.tMax();
  App.markAll.push(t); App.markAll.sort((a, b) => a - b);
  App.markers.push(t); App.markers.sort((a, b) => a - b); markersChanged();
  const n = App.markers.indexOf(t) + 1, rec = App.recs.main || App.recs.user;
  toast(`Marker M${n} at ${fmtTime(t - (st.t0 || 0), 0.1)}` + (fromLog ? ' (only on screen — log files are not changed)' : rec ? ' — saved in the log' : ''));
}
function markersFromStore(st){
  const c = st.byName.get('Marker'), out = []; if (!c || !st.n) return out;
  let prev = c.buf[st.phys(0)];
  for (let i = 1; i < st.n; i++){ const v = c.buf[st.phys(i)]; if (v > prev) out.push(st.tAt(i)); if (isFinite(v)) prev = v; }
  return out;
}
function gotoMarker(t){
  const st = App.store; if (!st) return;
  if (App.view.span === 'all' || !(App.view.span > 0)) App.view.span = Settings.span || 30;
  App.view.live = false; App.view.end = Math.min(st.tMax(), t + App.view.span / 2); syncLiveButton(); syncSpanSeg(); App.dirty = true;
}
function jumpMarker(dir){
  if (!App.markers.length){ toast('No markers yet — press M to drop one.'); return; }
  const [t0, t1] = viewRange(), mid = (t0 + t1) / 2, list = App.markers;
  const t = dir > 0 ? list.find(m => m > mid + 0.05) : [...list].reverse().find(m => m < mid - 0.05);
  if (t === undefined){ toast(dir > 0 ? 'No later marker.' : 'No earlier marker.'); return; }
  gotoMarker(t);
}

/* ═══════════════════════════════════════════════════════════════════════════
   Views
   ═══════════════════════════════════════════════════════════════════════════ */
const TP = (title, names, extra) => Object.assign({ type: 'strip', title, traces: names.map(n => typeof n === 'string' ? { name: n } : n), span: 1, h: 210 }, extra || {});
const MP = (title, z, extra) => Object.assign({ type: 'map', title, x: 'RPM', y: 'MAP', z, mode: 'grid', span: 1, h: 340 }, extra || {});
const DEFAULT_VIEWS = [
  { id: 'overview', name: 'MAIN', cols: 2, panels: [   // MAIN: the user's own dashboard (was 'Overview')
    TP('RPM · TPS · speed', ['RPM','TPS','VSS Speed'], { h: 200 }),
    TP('MAP & boost', ['MAP', { name: 'Boost Final Duty', color: '#2ee6b6' }], { h: 200 }),
    TP('Air / fuel', ['Int. WB AFR','Inj. Target AFR','Inj. Lambda Trim'], { h: 200 }),
    TP('Ignition', ['Ign. Adv. Final', { name: 'Ign. Adv. Spark Scatter Add', color: '#2ee6b6', axis: 'R' }], { h: 200 }),
    TP('Temperatures', ['Coolant Temp.','Intake Air Temp.'], { h: 200 }),
    TP('Electrical', ['Battery Voltage','Alt. Ctrl. Duty'], { h: 200 }),
    { type: 'table', role: 've', span: 1, h: 430 }, { type: 'table', role: 'ign', span: 1, h: 430 } ] },
  { id: 'cluster', name: 'Cluster', cols: 1, panels: [ { type: 'cluster', title: 'Cluster', span: 1, h: 0 } ] },
  { id: 'tune', name: 'Tune (VE autotune)', cols: 2, panels: [
    { type: 'table', role: 've', span: 1, h: 500, edit: true }, { type: 'tune', title: 'Tuning', span: 1, h: 500 },
    { type: 'table', role: 'ign', span: 1, h: 440, edit: true }, { type: 'table', role: 'afr', span: 1, h: 440, edit: true },
    TP('AFR vs target · closed-loop trim', ['Int. WB AFR', 'Inj. Target AFR', { name: 'Inj. Lambda Trim', axis: 'R' }], { span: 2, h: 200 }) ] },
];
const clone = o => JSON.parse(JSON.stringify(o));
function loadViews(){
  let v = null; try { v = JSON.parse(localStorage.getItem('me442dash.views.v2') || 'null'); } catch(e){}
  if (!Array.isArray(v) || !v.length) v = clone(DEFAULT_VIEWS);
  let mig = 0; try { mig = +(localStorage.getItem('me442dash.viewsMigr') || 0); } catch(e){}
  if (mig < 4){   // merged tuner: VE / ignition tables on the Overview, plus the Tune view
    const ov = v.find(x => x.id === 'overview');
    if (ov && !ov.panels.some(p => p.type === 'table')) ov.panels.push({ type: 'table', role: 've', span: 1, h: 430 }, { type: 'table', role: 'ign', span: 1, h: 430 });
    if (!v.some(x => x.id === 'tune')){ const i = v.findIndex(x => x.id === 'overview'); v.splice(i + 1, 0, clone(DEFAULT_VIEWS.find(x => x.id === 'tune'))); }
  }
  if (mig < 5){   // higher-contrast palette: move saved trace colours to the new equivalents
    for (const view of v) for (const p of view.panels) for (const tr of p.traces || []) if (tr.color && OLD_PALETTE_MAP[tr.color.toLowerCase()]) tr.color = OLD_PALETTE_MAP[tr.color.toLowerCase()];
  }
  if (mig < 6){   // MAIN is the dashboard in use: drop the stock views nobody used (a copy of the old list is kept)
    try { localStorage.setItem('me442dash.views.backup-before-v6', JSON.stringify(v)); } catch(e){}
    const UNUSED = ['engine', 'temps', 'boost', 'ign', 'fuel', 'idle', 'maps', '3d'];
    v = v.filter(x => !UNUSED.includes(x.id));
    const ov = v.find(x => x.id === 'overview'), named = v.find(x => x !== ov && /^\s*main\s*$/i.test(x.name || ''));
    if (named && ov) v = v.filter(x => x !== ov);          // a separate MAIN exists: the stock Overview isn't used
    else if (ov) ov.name = 'MAIN';
    const main = named || ov; if (main){ v = [main].concat(v.filter(x => x !== main)); }
    if (!v.length) v = clone(DEFAULT_VIEWS);
  }
  if (mig < 7){   // the Cluster view (gauges), after MAIN
    if (!v.some(x => x.id === 'cluster')){ const i = Math.max(0, v.findIndex(x => /^\s*main\s*$/i.test(x.name || ''))); v.splice(i + 1, 0, clone(DEFAULT_VIEWS.find(x => x.id === 'cluster'))); }
  }
  try { localStorage.setItem('me442dash.viewsMigr', '7'); } catch(e){}
  for (const view of v){ view.id = view.id || uid(); for (const p of view.panels) p.id = p.id || uid(); }
  return v;
}
let viewSaveTimer = null;
function viewChanged(){ clearTimeout(viewSaveTimer); viewSaveTimer = setTimeout(saveViews, 400); }
function saveViews(){ try { localStorage.setItem('me442dash.views.v2', JSON.stringify(App.views)); } catch(e){} }
function syncViewSel(){
  const s = $('viewSel'); s.textContent = '';
  App.views.forEach((v, k) => { const o = el('option', null, (k < 9 ? (k + 1) + '  ' : '') + v.name); o.value = v.id; if (v === App.cur) o.selected = true; s.appendChild(o); });
  for (const b of $('colSeg').children) b.classList.toggle('sel', +b.dataset.c === App.cur.cols);
}
function switchView(id){
  App.cur = App.views.find(v => v.id === id) || App.views[0]; Settings.viewId = App.cur.id; saveSettings();
  buildWork(); syncViewSel();
}
function buildWork(){
  const w = $('work'); panelIO.disconnect(); App.panels.forEach(p => p.destroy()); w.textContent = ''; App.panels = []; $('tip').classList.add('hidden'); App.hoverPanel = null;
  document.documentElement.style.setProperty('--cols', App.cur.cols);
  if (!App.store){
    const e = el('div', 'empty-work'), c = el('div', 'card');
    c.innerHTML = useUsb()
      ? '<h3>Not streaming yet</h3><div>Plug the ECU into this phone with a USB-C OTG cable or adapter and tap Connect ECU (the first time, Chrome asks you to allow the ECU). After that it connects by itself when plugged in, and reconnects if the link drops. Tap the top edge for the toolbar. Settings › Vehicle sets up your car.</div>'
      : '<h3>Not streaming yet</h3><div>Plug in the ECU\'s USB and it connects by itself (the very first time, click Connect ECU once and pick the port so the browser allows it). Close MEITE first — only one program can use the ECU\'s COM port. The link also reconnects by itself if it drops. Move the mouse to the top edge for the toolbar; ✎ Edit layout opens the channel list and panel controls. Scroll = zoom time · arrow keys = scroll the page. Settings › Vehicle sets up your car.</div>';
    const row = el('div', 'row'), b1 = el('button', 'primary', 'Connect ECU'), b3 = el('button', null, 'Open a log'), b4 = el('button', null, 'Try the demo');
    b1.onclick = () => userConnect(false); b3.onclick = openLogBrowser; b4.onclick = () => startDemo(); b4.title = 'A simulated ECU, to look around without a car'; row.append(b1, b3, b4);
    if (canInstall()){ const b5 = el('button', null, '⤓ Install app'); b5.title = 'Put Tooner Stoodio on your home screen / desktop as an app'; b5.onclick = installApp; row.appendChild(b5); } c.appendChild(row); e.appendChild(c); w.appendChild(e);
  }
  for (const spec of App.cur.panels){
    const T = panelTypes[spec.type]; if (!T) continue;
    const p = new T(spec); App.panels.push(p); w.appendChild(p.el); p.applySize(); panelIO.observe(p.el);
  }
  setTarget(App.panels.find(p => p.spec.type === 'strip') || null);
  App.dirty = true;
}
function setTarget(p){
  if (App.targetPanel === p) return;
  App.targetPanel = p; for (const q of App.panels) q.el.classList.toggle('target', q === p && p.spec.type === 'strip');
}
function addPanel(spec, atTop){
  spec.id = uid(); if (atTop) App.cur.panels.unshift(spec); else App.cur.panels.push(spec);
  viewChanged(); buildWork();
  const p = App.panels.find(q => q.spec === spec); if (p){ setTarget(p); p.el.scrollIntoView({ block: 'nearest' }); }
  return p;
}
function removePanel(p){ const i = App.cur.panels.indexOf(p.spec); if (i >= 0) App.cur.panels.splice(i, 1); viewChanged(); buildWork(); refreshChannelList(true); }
function movePanel(p, d){ const A = App.cur.panels, i = A.indexOf(p.spec), j = i + d; if (j < 0 || j >= A.length) return; [A[i], A[j]] = [A[j], A[i]]; viewChanged(); buildWork(); }
function onStoreChanged(){
  App.idMap = App.store ? new Map(App.store.chans.filter(c => c.id !== null).map(c => [c.id, c])) : null;
  buildChannelList(); fillDatalist();
  if ($('work').querySelector('.empty-work')) buildWork(); else for (const p of App.panels) p.onStore();
  renderSchemaTab(); App.dirty = true;
}
// "Install app": Chrome offers it on the hosted site (HTTPS). The button appears only when Chrome says the app can be installed.
const APP_QR = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 37 37\" shape-rendering=\"crispEdges\"><path fill=\"#ffffff\" d=\"M0 0h37v37H0z\"/><path stroke=\"#000000\" d=\"M2 2.5h7m2 0h1m1 0h1m1 0h1m2 0h5m2 0h1m2 0h7M2 3.5h1m5 0h1m3 0h1m1 0h6m4 0h1m3 0h1m5 0h1M2 4.5h1m1 0h3m1 0h1m1 0h1m1 0h4m1 0h1m1 0h7m2 0h1m1 0h3m1 0h1M2 5.5h1m1 0h3m1 0h1m1 0h5m1 0h1m1 0h1m2 0h2m3 0h1m1 0h1m1 0h3m1 0h1M2 6.5h1m1 0h3m1 0h1m1 0h2m3 0h1m1 0h1m2 0h1m4 0h1m2 0h1m1 0h3m1 0h1M2 7.5h1m5 0h1m1 0h3m2 0h5m2 0h2m4 0h1m5 0h1M2 8.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M10 9.5h1m1 0h3m1 0h2m5 0h1m2 0h1M2 10.5h1m1 0h5m2 0h1m2 0h2m1 0h1m1 0h1m4 0h3m1 0h5M3 11.5h1m3 0h1m2 0h1m1 0h1m5 0h1m1 0h2m2 0h2m2 0h2m1 0h2m1 0h1M7 12.5h4m2 0h1m3 0h1m2 0h1m3 0h1m5 0h1m1 0h2M2 13.5h1m1 0h4m1 0h4m1 0h1m1 0h1m1 0h1m4 0h2m1 0h3m1 0h5M2 14.5h1m2 0h1m1 0h3m1 0h2m7 0h1m2 0h1m1 0h3m2 0h2m1 0h2M4 15.5h2m1 0h1m1 0h3m2 0h1m1 0h4m2 0h2m1 0h1m1 0h2m2 0h1m1 0h2M4 16.5h2m2 0h1m3 0h1m7 0h2m1 0h2m1 0h3m2 0h1m1 0h1M4 17.5h2m1 0h1m1 0h5m4 0h1m2 0h3m3 0h2m1 0h3M3 18.5h4m1 0h1m2 0h1m3 0h2m2 0h1m1 0h2m3 0h2m1 0h2m3 0h1M3 19.5h1m1 0h3m4 0h3m1 0h1m2 0h1m1 0h1m2 0h2m2 0h2m1 0h2m1 0h1M2 20.5h3m1 0h5m3 0h1m2 0h1m1 0h1m2 0h1m1 0h1m1 0h2m1 0h2m1 0h2M2 21.5h1m1 0h2m1 0h1m2 0h1m1 0h1m1 0h3m2 0h2m4 0h1m3 0h4M2 22.5h1m1 0h2m2 0h2m1 0h1m2 0h1m2 0h2m3 0h6m1 0h3m1 0h1M2 23.5h2m3 0h1m3 0h1m2 0h4m2 0h1m2 0h1m1 0h1m2 0h2m1 0h1m2 0h1M2 24.5h1m2 0h4m1 0h1m5 0h3m3 0h2m5 0h2m2 0h1M2 25.5h1m3 0h2m2 0h1m2 0h3m1 0h1m2 0h1m2 0h3m1 0h3m1 0h2m1 0h1M2 26.5h1m2 0h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m2 0h1m2 0h6m2 0h2M10 27.5h2m6 0h1m1 0h2m1 0h2m1 0h1m3 0h1m1 0h3M2 28.5h7m2 0h1m3 0h1m1 0h2m1 0h1m2 0h1m1 0h2m1 0h1m1 0h1m1 0h2M2 29.5h1m5 0h1m1 0h1m3 0h2m1 0h2m4 0h4m3 0h5M2 30.5h1m1 0h3m1 0h1m1 0h2m3 0h1m1 0h1m2 0h1m2 0h1m2 0h6m1 0h2M2 31.5h1m1 0h3m1 0h1m1 0h1m1 0h1m3 0h4m2 0h4m1 0h1m2 0h3m1 0h1M2 32.5h1m1 0h3m1 0h1m1 0h4m6 0h2m1 0h1m4 0h2m1 0h2M2 33.5h1m5 0h1m2 0h3m1 0h2m1 0h1m1 0h4m3 0h2m1 0h3M2 34.5h7m1 0h3m1 0h1m1 0h1m1 0h2m1 0h2m2 0h5m1 0h1m1 0h1\"/></svg>\n";
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (!App.store && App.cur) buildWork(); });
addEventListener('appinstalled', () => { installEvt = null; toast('Installed — open Tooner Stoodio from your home screen. It works without signal.'); if (!App.store && App.cur) buildWork(); });
function canInstall(){ return !!installEvt && !matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches; }
async function installApp(){ const e = installEvt; if (!e) return; installEvt = null; e.prompt(); try { await e.userChoice; } catch(x){} if (!App.store && App.cur) buildWork(); }
function fillDatalist(){
  const dl = $('chanNames'); dl.textContent = '';
  const names = App.store ? App.store.chans.map(c => c.name) : [...new Set(Object.values(NAMES).concat(DERIVED.map(d => d.name)))];
  const coll = new Intl.Collator(undefined, { numeric: true }), frag = document.createDocumentFragment();
  for (const n of names.sort(coll.compare)){ const o = el('option'); o.value = n; frag.appendChild(o); }
  dl.appendChild(frag);
}

/* ═══════════════════════════════════════════════════════════════════════════
   Channel list (sidebar)
   ═══════════════════════════════════════════════════════════════════════════ */
let chanFilter = 'all';
function plottedColors(){
  const m = new Map(); if (!App.cur) return m;
  for (const p of App.cur.panels){ if (p.type === 'strip') for (const t of p.traces) if (!m.has(t.name)) m.set(t.name, t.color || PALETTE[0]); }
  return m;
}
function gaugeSet(){ const s = new Set(); if (App.cur) for (const p of App.cur.panels) if (p.type === 'gauges') p.tiles.forEach(t => s.add(t)); return s; }
function buildChannelList(){
  const list = $('chanList'); list.textContent = ''; if (!App.store) return;
  for (const c of App.store.chans.slice().sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))){
    const row = el('div', 'chan'), key = el('span', 'key'), nm = el('span', 'nm', c.name), v = el('span', 'v'), plus = el('button', null, '⊕'), star = el('button', 'star', '☆');
    row.draggable = true; nm.title = c.name + (c.id !== null ? `  ·  ID ${c.id}` : '  ·  calculated') + `  ·  ${TYPE_INFO[c.type] ? TYPE_INFO[c.type].n : ''}  ·  ${c.kind}`;
    plus.title = 'New plot with this channel'; star.title = 'Toggle gauge tile';
    row.append(key, nm, v, plus, star); row._c = c; row._v = v; row._key = key; row._star = star;
    row.onclick = e => { if (e.target === plus || e.target === star) return; addToTarget(c.name); };
    plus.onclick = e => { e.stopPropagation(); addPanel(TP(c.name, [c.name])); refreshChannelList(true); };
    star.onclick = e => { e.stopPropagation(); toggleGauge(c.name); };
    row.addEventListener('dragstart', e => { e.dataTransfer.setData('text/me442-chan', c.name); e.dataTransfer.effectAllowed = 'copy'; });
    list.appendChild(row);
  }
  refreshChannelList(true);
}
function addToTarget(name){
  const p = App.targetPanel;
  if (p && p.spec.type === 'strip'){ p.addChannel(name); p.el.scrollIntoView({ block: 'nearest' }); }
  else addPanel(TP(name, [name]));
  refreshChannelList(true);
}
function toggleGauge(name){
  let g = App.cur.panels.find(p => p.type === 'gauges');
  if (!g){ addPanel({ type: 'gauges', title: 'Gauges', span: App.cur.cols, h: 128, tiles: [name] }, true); refreshChannelList(true); return; }
  const i = g.tiles.indexOf(name); if (i >= 0) g.tiles.splice(i, 1); else g.tiles.push(name);
  viewChanged(); const p = App.panels.find(q => q.spec === g); if (p) p.buildHead(); refreshChannelList(true);
}
function refreshChannelList(full){
  const st = App.store; if (!st) return;
  const q = $('chanSearch').value.trim().toLowerCase(), colors = full ? plottedColors() : null, gauges = full ? gaugeSet() : null, now = st.tMax();
  const sidebarOpen = $('sidebar').classList.contains('show') || $('sidebar').classList.contains('pinned');
  if (!full && !sidebarOpen) return;   // nothing to update while the list is hidden (runs 4×/s)
  for (const row of $('chanList').children){
    const c = row._c;
    if (full || chanFilter === 'active'){
      const show = (!q || c.name.toLowerCase().includes(q) || String(c.id) === q) &&
        (chanFilter === 'all' || (chanFilter === 'active' && now - c.lastChangeT < 10) || (chanFilter === 'plotted' && (colors || plottedColors()).has(c.name)));
      row.classList.toggle('hidden', !show);
      if (colors){ row._key.style.background = colors.get(c.name) || 'transparent'; const g = gauges.has(c.name); row._star.textContent = g ? '★' : '☆'; row._star.classList.toggle('sel', g); }
    }
    if (!sidebarOpen || row.classList.contains('hidden')) continue;
    const txt = fmtVal(c, c.last); if (row._v.textContent !== txt) row._v.textContent = txt;
  }
}

/* ═══════════════════════════════════════════════════════════════════════════
   Popovers & modals
   ═══════════════════════════════════════════════════════════════════════════ */
function closePops(){ document.querySelectorAll('.pop').forEach(p => p.remove()); }
function openPop(anchor){ closePops(); const p = el('div', 'pop'); p._anchor = anchor; document.body.appendChild(p); return p; }
function placePop(p, anchor){
  const r = anchor.getBoundingClientRect();
  let left = r.left, top = r.bottom + 4;
  if (left + p.offsetWidth > innerWidth - 8) left = innerWidth - p.offsetWidth - 8;
  if (top + p.offsetHeight > innerHeight - 8) top = Math.max(8, r.top - p.offsetHeight - 4);
  p.style.left = Math.max(8, left) + 'px'; p.style.top = top + 'px';
}
function colorPop(anchor, cur, cb){
  const p = openPop(anchor); p.appendChild(el('h4', null, 'Trace colour'));
  const sw = el('div', 'sw');
  for (const c of SWATCHES){ const b = el('button', c.toLowerCase() === (cur || '').toLowerCase() ? 'sel' : ''); b.style.background = c; b.title = c; b.onclick = () => { cb(c); closePops(); }; sw.appendChild(b); }
  p.appendChild(sw);
  const l = el('label', null, 'Custom'), inp = el('input'); inp.type = 'color'; inp.value = cur || '#338ced'; inp.oninput = () => cb(inp.value); l.appendChild(inp); p.appendChild(l);
  placePop(p, anchor);
}
function menuPop(anchor, title, items){
  const p = openPop(anchor); if (title) p.appendChild(el('h4', null, title));
  for (const it of items){ if (it === '-'){ p.appendChild(el('hr')); continue; } const b = el('button', 'mi' + (it.dim ? ' dim' : ''), it.t); b.onclick = () => { closePops(); it.fn(); }; p.appendChild(b); }
  placePop(p, anchor); return p;
}
function openModal(title, body, buttons, wide){
  const m = $('modal'); m.textContent = ''; m.classList.remove('hidden');
  const card = el('div', 'mcard'), h = el('div', 'mhead'), b = el('div', 'mbody'), f = el('div', 'mfoot');
  if (!wide) card.style.width = 'min(560px,94vw)';
  h.appendChild(el('h3', null, title)); h.appendChild(el('div', 'spacer')); const x = el('button', 'ghost', '✕'); x.onclick = closeModal; h.appendChild(x);
  b.appendChild(body); for (const bt of buttons || []) f.appendChild(bt);
  card.append(h, b); if (buttons && buttons.length) card.appendChild(f); m.appendChild(card);
  m.onclick = e => { if (e.target === m) closeModal(); };
  return card;
}
function closeModal(){ const m = $('modal'); m.classList.add('hidden'); m.textContent = ''; if (m._resolve){ const r = m._resolve; m._resolve = null; r(null); } }
function askText(title, def){
  return new Promise(res => {
    const inp = el('input'); inp.type = 'text'; inp.value = def || ''; inp.style.width = '100%';
    const ok = el('button', 'primary', 'OK'), cancel = el('button', null, 'Cancel');
    openModal(title, inp, [cancel, ok]); $('modal')._resolve = res;
    const done = v => { $('modal')._resolve = null; closeModal(); res(v); };
    ok.onclick = () => done(inp.value.trim()); cancel.onclick = () => done(null);
    inp.onkeydown = e => { if (e.key === 'Enter') done(inp.value.trim()); if (e.key === 'Escape') done(null); };
    setTimeout(() => { inp.focus(); inp.select(); }, 0);
  });
}
function askChannel(title){
  return new Promise(res => {
    const box = el('div'), inp = el('input'), list = el('div'); inp.type = 'search'; inp.placeholder = 'Search…'; inp.style.width = '100%';
    list.style.cssText = 'max-height:52vh;overflow:auto;margin-top:8px';
    const names = App.store ? App.store.chans.map(c => c.name) : Object.values(NAMES);
    const render = () => { list.textContent = ''; const q = inp.value.toLowerCase();
      for (const n of names.filter(n => n.toLowerCase().includes(q)).sort().slice(0, 300)){ const b = el('button', 'mi', n); b.style.cssText = 'display:block;width:100%;text-align:left;border:none;background:none;padding:4px 6px'; b.onclick = () => { $('modal')._resolve = null; closeModal(); res(n); }; list.appendChild(b); } };
    inp.oninput = render; box.append(inp, list); openModal(title, box, []); $('modal')._resolve = res; render(); setTimeout(() => inp.focus(), 0);
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   Logs browser
   ═══════════════════════════════════════════════════════════════════════════ */
async function openLogBrowser(){
  const body = el('div'), head = el('div'); head.style.cssText = 'display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap';
  const search = el('input'); search.type = 'search'; search.placeholder = 'Filter…'; search.style.flex = '1';
  const kinds = el('div', 'seg'); let kind = openLogBrowser.kind || 'all';
  for (const [k, t] of [['all', 'All'], ['user', 'User logs'], ['main', 'Main logs']]){ const b = el('button', k === kind ? 'sel' : '', t); b.onclick = () => { openLogBrowser.kind = k; openLogBrowser(); }; kinds.appendChild(b); }
  const pick = el('button', null, FS.opfs ? 'Phone storage' : FS.dir ? 'Change folder…' : 'Choose logs folder…'), other = el('button', null, 'Open other file…'); if (FS.opfs) pick.disabled = true;
  pick.onclick = async () => { if (await pickLogsDir()) openLogBrowser(); };
  other.onclick = () => $('fileInput').click();
  head.append(kinds, search, pick, other); body.appendChild(head);
  const info = el('div', 'hint'); body.appendChild(info);
  const table = el('table'); body.appendChild(table);
  openModal('Logs', body, [], true);
  let dir = FS.dir;
  if (dir && FS.perm !== 'granted'){
    info.textContent = `Folder "${dir.name}" needs permission again (browser security).`;
    const allow = el('button', 'primary', 'Allow access'); allow.onclick = async () => { await ensureLogsDir(true); openLogBrowser(); }; info.appendChild(document.createTextNode(' ')); info.appendChild(allow); return;
  }
  if (!dir){ info.textContent = 'Pick a folder for logs (for example dev › projects › Tooner Stoodio › Logs). Recordings are saved there automatically.'; return; }
  // logs live in User/, Main/<date>/ and (older ones) the folder itself
  const all = [];
  const walk = async (d, path) => { for await (const [name, h] of d.entries()){
    if (h.kind === 'file' && /\.(csv|medraw)$/i.test(name)) all.push({ name, h, path, kind: path[0] === 'User' || /^USER LOG/i.test(name) ? 'user' : path[0] === 'Main' ? 'main' : 'other' });
    else if (h.kind === 'directory' && path.length < 2 && name !== 'Backups') await walk(h, path.concat(name)); } };
  try { await walk(dir, []); } catch(e){ info.textContent = 'Could not read the folder: ' + e.message; return; }
  const files = [];
  for (const F of all) if (kind === 'all' || F.kind === kind || (kind === 'main' && F.kind === 'other')){ F.f = await F.h.getFile(); files.push(F); }
  files.sort((a, b) => b.f.lastModified - a.f.lastModified);
  const total = files.reduce((n, F) => n + F.f.size, 0), fmtSize = n => n > 1e9 ? (n / 1e9).toFixed(2) + ' GB' : n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.ceil(n / 1e3) + ' kB';
  info.textContent = `Folder: ${dir.name} · ${files.length} logs · ${fmtSize(total)} · click a log to open it; "Whole drive" opens every part of a long drive as one log.`;
  const hr = el('tr'); ['Log', 'Type', 'Recorded', 'Duration', 'Channels', 'Size'].forEach(t => hr.appendChild(el('th', null, t))); table.appendChild(hr);
  const rows = [];
  for (const F of files){
    const tr = el('tr', 'click'), d = new Date(F.f.lastModified);
    const dur = el('td', 'num', '…'), chs = el('td', 'num', '…'), ty = el('td', null, F.kind === 'user' ? 'USER LOG' : F.kind === 'main' ? 'main' : '');
    if (F.kind === 'user'){ ty.style.color = 'var(--accent)'; ty.style.fontWeight = '600'; }
    tr.append(el('td', null, F.name), ty, el('td', 'num', d.toLocaleString()), dur, chs, el('td', 'num', fmtSize(F.f.size)));
    tr.title = [dir.name, ...F.path, F.name].join(' › ');
    tr.onclick = () => openLogFile(F.f); table.appendChild(tr); rows.push({ tr, F, dur, chs });
    if (FS.opfs){   // phone: logs are in app storage — get them out with Share (Drive, email…) or Download
      const box = el('span'); box.style.cssText = 'margin-left:8px;display:inline-flex;gap:4px';
      const sh = el('button', null, 'Share'), dl = el('button', null, '⤓'); sh.style.cssText = dl.style.cssText = 'padding:1px 8px;font-size:11px';
      dl.title = 'Download to the phone'; dl.onclick = e => { e.stopPropagation(); download(F.f, F.name); };
      sh.onclick = async e => { e.stopPropagation(); const file = new File([F.f], F.name, { type: 'text/csv' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) try { await navigator.share({ files: [file], title: F.name }); } catch(x){} else download(F.f, F.name); };
      box.append(sh, dl); tr.cells[0].appendChild(box);
    }
  }
  if (!files.length) info.textContent = `No ${kind === 'user' ? 'user ' : kind === 'main' ? 'main ' : ''}logs in "${dir.name}" yet. Recordings will appear here.`;
  search.oninput = () => { const q = search.value.toLowerCase(); for (const r of rows) r.tr.classList.toggle('hidden', !r.F.name.toLowerCase().includes(q)); };
  setTimeout(() => search.focus(), 0);
  // fill in durations from the first and last lines of each CSV (cheap partial reads)
  for (const r of rows){
    if (!/\.csv$/i.test(r.F.name)){ r.dur.textContent = 'raw'; r.chs.textContent = ''; continue; }
    try {
      const headTxt = await r.F.f.slice(0, 65536).text(), tailTxt = await r.F.f.slice(Math.max(0, r.F.f.size - 65536)).text();
      const hl = headTxt.split(/\r?\n/), hdr = hl[0] || '', firstT = parseFloat((hl[1] || '').split(',')[0]);
      const tl = tailTxt.trim().split(/\r?\n/), lastT = parseFloat((tl[tl.length - 1] || '').split(',')[0]);
      r.chs.textContent = String(Math.max(0, hdr.split(',').length - 1));
      const sec = lastT - (isFinite(firstT) ? firstT : 0); r.dur.textContent = isFinite(sec) ? fmtTime(sec, 1) : '—';
      r.hdr = hdr; r.sec = sec;
      const m = r.F.name.match(/(\d{4})-(\d\d)-(\d\d) (\d\d)-(\d\d)-(\d\d)/);
      if (m) r.start = new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime();
    } catch(e){ r.dur.textContent = '—'; }
  }
  // Main-log parts of one drive: the next part starts (by its file name) where the previous one ended, same channels.
  const mains = rows.filter(r => r.F.kind === 'main' && isFinite(r.start) && isFinite(r.sec)).sort((a, b) => a.start - b.start);
  const drives = []; let curD = null;
  for (const r of mains){
    const p = curD && curD[curD.length - 1];
    if (p && p.hdr === r.hdr && Math.abs(r.start - (p.start + p.sec * 1000)) < 4000) curD.push(r); else drives.push(curD = [r]);
  }
  for (const D of drives){ if (D.length < 2) continue;
    const total = D.reduce((n, r) => n + r.sec, 0);
    D.forEach((r, k) => {
      r.tr.cells[1].textContent = `main ${k + 1}/${D.length}`;
      const b = el('button', null, `▶ Whole drive · ${fmtTime(total, 1)}`); b.style.cssText = 'margin-left:8px;padding:1px 8px;font-size:11px';
      b.title = `Open all ${D.length} parts of this drive as one continuous log`;
      b.onclick = e => { e.stopPropagation(); openDrive(D.map(x => x.F.f)); };
      r.tr.cells[0].appendChild(b);
    });
  }
}

/* ═══════════════════════════════════════════════════════════════════════════
   Settings: general, colour scales, alarms, state labels
   ═══════════════════════════════════════════════════════════════════════════ */
function pseudoChan(name){ const D = defOf(name); return chanOf(name) || { name, id: null, kind: (DERIVED.find(d => d.name === name) || {}).kind || inferKind(name), type: 0, trimMult: true, rawMax: 0, adc: !!(D && D[2] === 'ADCRaw'), uh: D ? D[1] : '' }; }
function openSettings(tab){
  tab = tab || 'general';
  const body = el('div'), tabs = el('div', 'seg'); tabs.style.marginBottom = '10px';
  const panes = { general: settingsGeneral, vehicle: settingsVehicle, scales: settingsScales, alarms: settingsAlarms, states: settingsStates };
  for (const [k, t] of [['general', 'General'], ['vehicle', 'Vehicle'], ['scales', 'Colour scales'], ['alarms', 'Alarms'], ['states', 'State labels']]){ const b = el('button', k === tab ? 'sel' : '', t); b.onclick = () => openSettings(k); tabs.appendChild(b); }
  body.appendChild(tabs); body.appendChild(panes[tab]());
  const done = el('button', 'primary', 'Done'); done.onclick = () => { saveSettings(); closeModal(); App.dirty = true; for (const p of App.panels) p.needs = true; refreshChannelList(true); };
  openModal('Settings', body, [done], true);
}
function settingsGeneral(){
  const d = el('div'), t = el('table');
  const row = (label, ctl, hint) => { const tr = el('tr'), a = el('td', null, label), b = el('td'); b.appendChild(ctl); if (hint){ const h = el('div', 'hint', hint); h.style.margin = '2px 0 0'; b.appendChild(h); } tr.append(a, b); t.appendChild(tr); };
  const chk = (key, fn) => { const c = el('input'); c.type = 'checkbox'; c.checked = !!Settings[key]; c.onchange = () => { Settings[key] = c.checked; saveSettings(); if (fn) fn(); }; return c; };
  { const c = el('input'); c.type = 'checkbox'; c.checked = Settings.keepAwake !== false; c.onchange = () => { Settings.keepAwake = c.checked; saveSettings(); wakeTick(); };
    row('Keep the screen on while the ECU is connected', c, 'Stops the laptop dimming or sleeping during a drive. Released when the ECU disconnects.'); }
  row('Always log while the engine runs', chk('autoRecord', updateRecUi),'Main logs: Logs › Main › date. Starts 2 s after the engine is running and closes 15 s after it stops. The ● User log button records separately to Logs › User.');
  const sp = el('select'); for (const m of [5, 10, 15, 30, 60]){ const o = el('option', null, m + ' min'); o.value = m; if (m === (Settings.logSplitMin || 10)) o.selected = true; sp.appendChild(o); }
  sp.onchange = () => { Settings.logSplitMin = +sp.value; saveSettings(); };
  row('Start a new main log file every', sp, 'About 15–20 MB per hour of driving in total, whatever the split (a 10-minute file is 2–3 MB).');
  const rr = el('input'); rr.type = 'number'; rr.value = Settings.runRpm; rr.onchange = () => { Settings.runRpm = Math.max(50, +rr.value || 400); saveSettings(); };
  row('"Engine running" above (rpm)', rr, 'Used by auto-record and alarms (alarms are off below this).');
  row('Alarm sound', chk('beep'));
  { // sharing: every browser runs its own copy; nothing leaves the device
    const URL_APP = 'https://cknight10010.github.io/tooner-stoodio/', box = el('div');
    const link = el('a', null, URL_APP); link.href = URL_APP; link.target = '_blank'; link.style.color = 'var(--accent, #7cc4ff)';
    const btn = el('button', null, navigator.share ? 'Share link' : 'Copy link'); btn.style.marginLeft = '8px';
    btn.onclick = async () => { try { if (navigator.share) await navigator.share({ title: 'Tooner Stoodio', url: URL_APP }); else { await navigator.clipboard.writeText(URL_APP); toast('Link copied'); } } catch(e){} };
    box.append(link, btn);
    const qr = el('div'); qr.innerHTML = APP_QR; qr.style.cssText = 'width:150px;height:150px;margin-top:8px;border-radius:6px;overflow:hidden;background:#fff';
    qr.title = 'Scan with the phone camera to open the app'; box.appendChild(qr);
    if (IS_ANDROID){ const ap = el('a', null, '⤓ Android helper: open Tooner Stoodio automatically when the ECU is plugged in'); ap.href = URL_APP + 'Tooner-Stoodio.apk'; ap.style.cssText = 'display:block;margin-top:8px;color:var(--accent, #7cc4ff)'; box.appendChild(ap); }
    if (canInstall()){ const ib = el('button', 'primary', 'Install on this device'); ib.style.cssText = 'display:block;margin-top:8px'; ib.onclick = installApp; box.appendChild(ib); }
    row('Use it on another phone or computer', box, 'Scan the code with your phone\'s camera, or open the link in Chrome, then ⋮ › Install app. Anyone can open this link in Chrome (desktop or Android) or Edge and install it. Each copy is separate: settings, views, vehicle setup and logs stay on that device and are never uploaded. Set your car in Settings › Vehicle.');
  }
  const lf = el('div'); lf.style.cssText = 'display:flex;gap:8px;align-items:center';
  lf.append(el('span', null, FS.opfs ? 'Phone storage (in this app — Logs › Share / ⤓ to get them out)' : FS.dir ? FS.dir.name + (FS.perm === 'granted' ? '' : ' (needs permission)') : 'not set — logs download instead'));
  const ch = el('button', null, FS.dir ? 'Change…' : 'Choose…'); ch.onclick = async () => { await pickLogsDir(); openSettings('general'); }; lf.appendChild(ch);
  row('Logs folder', lf);
  row('Keep toolbar visible', chk('topPinned', applyChrome)); row('Keep channel list visible', chk('sidePinned', applyChrome));
  if (App.session && App.session.kind === 'demo'){ const c = el('input'); c.type = 'checkbox'; c.checked = !!App.demoOverheat; c.onchange = () => App.demoOverheat = c.checked; row('Demo: simulate overheating', c, 'Lets you see the coolant alarm.'); }
  d.appendChild(t); return d;
}
// Vehicle: what gear / acceleration / torque / power are computed from. Changes recompute the data already held.
function settingsVehicle(){
  const d = el('div'), t = el('table'), V = Settings.vehicle;
  d.appendChild(el('div', 'hint', 'Used for Gear (calc), Accel, Torque (est.) and Power (est.), the cluster tach and the speed glitch filter. Changing anything here recomputes them for the data on screen.'));
  const row = (label, ctl, hint) => { const tr = el('tr'), a = el('td', null, label), b = el('td'); b.appendChild(ctl); if (hint){ const h = el('div', 'hint', hint); h.style.margin = '2px 0 0'; b.appendChild(h); } tr.append(a, b); t.appendChild(tr); };
  let timer = 0; const changed = () => { saveSettings(); clearTimeout(timer); timer = setTimeout(() => { gearCenters.key = null; rebuildDerived(); }, 400); };
  const num = (key, step, fn) => { const i = el('input'); i.type = 'number'; i.step = step || 'any'; i.value = V[key]; i.style.width = '90px'; i.onchange = () => { const v = +i.value; if (isFinite(v) && v > 0){ V[key] = fn ? fn(v) : v; changed(); } }; return i; };
  row('Weight with driver (lb)', num('massLb', 10), 'Mass for torque / power. A turbo NB2 with driver is about 2,500–2,600 lb.');
  row('Drag area Cd·A (m²)', num('cda', 0.01), 'NB Miata ≈ 0.38 × 1.6 m² ≈ 0.62 (hardtop/roof up).');
  row('Rolling resistance', num('crr', 0.001));
  const gb = el('select'); for (const [k, l] of [['auto', 'Auto-detect (NB2 6-speed / NB 5-speed)'], ['nb6', GEARBOXES.nb6.label], ['nb5', GEARBOXES.nb5.label], ['custom', 'Custom ratios']]){ const o = el('option', null, l); o.value = k; if (k === (V.gearbox || 'auto')) o.selected = true; gb.appendChild(o); }
  const cust = el('div'); cust.style.cssText = 'display:flex;gap:6px;align-items:center;margin-top:4px';
  const rat = el('input'); rat.placeholder = 'e.g. 3.76 2.269 1.646 1.257 1.0 0.843'; rat.value = V.ratios || ''; rat.style.width = '230px';
  const fin = el('input'); fin.type = 'number'; fin.step = 'any'; fin.placeholder = 'final'; fin.value = V.final || ''; fin.style.width = '70px';
  rat.onchange = () => { V.ratios = rat.value; changed(); }; fin.onchange = () => { V.final = +fin.value || 0; changed(); };
  cust.append(rat, el('span', 'hint', 'final'), fin); cust.classList.toggle('hidden', gb.value !== 'custom');
  gb.onchange = () => { V.gearbox = gb.value; V.cal = null; cust.classList.toggle('hidden', gb.value !== 'custom'); changed(); };
  const gw = el('div'); gw.append(gb, cust);
  const cal = V.cal ? `Learned: ${(GEARBOXES[V.cal.box] || { label: 'custom' }).label}, ratio scale ${V.cal.scale} (from ${(V.cal.n || 0).toLocaleString()} steady samples).` : 'Not learned yet — it calibrates itself from steady driving in gear.';
  row('Gearbox', gw, cal);
  const ty = el('input'); ty.value = V.tyre || ''; ty.placeholder = '205/45R16'; ty.style.width = '110px'; ty.onchange = () => { V.tyre = ty.value; V.cal = null; changed(); };
  row('Tyre size', ty, 'Sets rpm per mph in each gear; small errors are learned away.');
  const rc = el('button', null, 'Re-learn gears'); rc.onclick = () => { V.cal = null; GearLearn.hist.fill(0); GearLearn.total = GearLearn.since = 0; changed(); toast('Gear calibration cleared — it re-learns from the data.'); };
  row('', rc);
  row('Redline (rpm)', num('redline', 100, v => Math.max(3000, Math.min(12000, v))), 'Tach colour map and shift light.');
  row('Speed glitch filter: max (mph)', num('speedMax', 5), 'Vehicle-speed samples above this, or jumps no car can make, are replaced by the last good value.');
  d.appendChild(t); return d;
}
function settingsScales(){
  const d = el('div'); d.appendChild(el('div', 'hint', 'Value colours for gauges and plot bands. Each row covers values up to its limit (in the units shown). Colours: none, good (green), warning (amber), critical (red), cold (blue).'));
  for (const name of Object.keys(Settings.scales)){
    const segs = Settings.scales[name], c = pseudoChan(name), U = unitFor(c);
    const box = el('div'); box.style.cssText = 'border:1px solid var(--line);border-radius:8px;padding:8px;margin-bottom:8px';
    const h = el('div'); h.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:4px'; h.appendChild(el('b', null, name)); h.appendChild(el('span', 'hint', U.u ? `(${U.u})` : '')); h.appendChild(el('div', 'spacer'));
    const del = el('button', 'ghost', 'Remove'); del.onclick = () => { delete Settings.scales[name]; saveSettings(); openSettings('scales'); }; h.appendChild(del); box.appendChild(h);
    const t = el('table');
    segs.forEach((s, k) => {
      const tr = el('tr'), lim = el('input'), col = el('select'), lab = el('input'), x = el('button', 'ghost', '✕');
      lim.type = 'number'; lim.step = 'any'; lab.type = 'text'; lab.value = s.l || ''; lab.placeholder = 'label';
      if (s.max === Infinity){ lim.disabled = true; lim.placeholder = 'and above'; } else lim.value = +U.f(s.max).toFixed(1);
      for (const o of ['none', 'good', 'warning', 'critical', 'cold']){ const op = el('option', null, o); op.value = o; if (o === s.c) op.selected = true; col.appendChild(op); }
      lim.onchange = () => { s.max = U.inv(+lim.value); segs.sort((a, b) => a.max - b.max); saveSettings(); };
      col.onchange = () => { s.c = col.value; saveSettings(); }; lab.onchange = () => { s.l = lab.value; saveSettings(); };
      x.onclick = () => { if (segs.length > 1){ segs.splice(k, 1); if (segs[segs.length - 1].max !== Infinity) segs[segs.length - 1].max = Infinity; saveSettings(); openSettings('scales'); } };
      const sw = el('span'); sw.style.cssText = `display:inline-block;width:12px;height:12px;border-radius:3px;background:${STATUS_COLORS[s.c] || 'transparent'};border:1px solid var(--line)`;
      tr.append(el('td', null, k === segs.length - 1 ? 'above' : 'up to'), (() => { const td = el('td'); td.appendChild(lim); return td; })(), (() => { const td = el('td'); td.append(sw, document.createTextNode(' '), col); return td; })(), (() => { const td = el('td'); td.appendChild(lab); return td; })(), (() => { const td = el('td'); td.appendChild(x); return td; })());
      t.appendChild(tr);
    });
    box.appendChild(t);
    const add = el('button', 'ghost', '＋ Add range'); add.onclick = () => { const last = segs[segs.length - 2]; segs.splice(segs.length - 1, 0, { max: last ? last.max * 1.1 : 0, c: 'warning', l: '' }); saveSettings(); openSettings('scales'); }; box.appendChild(add);
    d.appendChild(box);
  }
  const row = el('div'); row.style.cssText = 'display:flex;gap:8px';
  const add = el('button', null, '＋ Colour scale for a channel…'); add.onclick = async () => { const n = await askChannel('Channel for a colour scale'); if (n){ Settings.scales[n] = [{ max: 0, c: 'good', l: '' }, { max: Infinity, c: 'warning', l: '' }]; saveSettings(); } openSettings('scales'); };
  const rst = el('button', 'ghost', 'Restore defaults'); rst.onclick = () => { Settings.scales = JSON.parse(JSON.stringify(DEFAULT_SCALES, (k, v) => v === Infinity ? 1e99 : v)); for (const k in Settings.scales) for (const s of Settings.scales[k]) if (s.max >= 1e98) s.max = Infinity; saveSettings(); openSettings('scales'); };
  row.append(add, rst); d.appendChild(row); return d;
}
function settingsAlarms(){
  const d = el('div'); d.appendChild(el('div', 'hint', 'Critical alarms flash the whole screen red and sound a tone; warnings show an amber banner. Alarms only run while the ECU is connected and streaming and the engine has been running for 2 s; each one shows only while its condition holds (after the delay) and clears by itself. Values are in the units shown. “rises by” watches a counter: it takes a baseline “Delay” seconds after the engine starts and flashes for 1 second on every later climb larger than the limit.'));
  const t = el('table'), hr = el('tr'); ['On', 'Name', 'Channel', '', 'Limit', 'And also (optional)', 'Delay s', 'Level', ''].forEach(h => hr.appendChild(el('th', null, h))); t.appendChild(hr);
  const chanIn = (v, fn) => { const i = el('input'); i.setAttribute('list', 'chanNames'); i.value = v || ''; i.style.width = '128px'; i.onchange = () => fn(i.value.trim()); return i; };
  const opSel = (v, fn, rises) => { const s = el('select'); for (const o of rises ? ['>', '<', 'rises'] : ['>', '<']){ const op = el('option', null, o === 'rises' ? 'rises by >' : o); op.value = o; if (o === v) op.selected = true; s.appendChild(op); } s.onchange = () => fn(s.value); return s; };
  const numIn = (ch, v, fn) => { const U = unitFor(pseudoChan(ch)), w = el('span'), i = el('input'); i.type = 'number'; i.step = 'any'; i.value = isFinite(v) ? +U.f(v).toFixed(1) : ''; i.onchange = () => fn(U.inv(+i.value)); w.append(i, document.createTextNode(' ' + U.u)); return w; };
  Settings.alarms.forEach((a, k) => {
    const tr = el('tr'), td = n => { const c = el('td'); c.appendChild(n); return c; };
    const on = el('input'); on.type = 'checkbox'; on.checked = a.on; on.onchange = () => { a.on = on.checked; saveSettings(); };
    const nm = el('input'); nm.type = 'text'; nm.value = a.name; nm.style.width = '130px'; nm.onchange = () => { a.name = nm.value; saveSettings(); };
    const andBox = el('span'); andBox.style.cssText = 'display:flex;gap:4px;align-items:center';
    andBox.append(chanIn(a.and && a.and.ch, v => { a.and = v ? Object.assign(a.and || { op: '>', v: 0 }, { ch: v }) : null; saveSettings(); openSettings('alarms'); }));
    if (a.and){ andBox.append(opSel(a.and.op, v => { a.and.op = v; saveSettings(); }), numIn(a.and.ch, a.and.v, v => { a.and.v = v; saveSettings(); })); }
    const dl = el('input'); dl.type = 'number'; dl.step = '0.1'; dl.value = a.delay; dl.style.width = '60px'; dl.onchange = () => { a.delay = Math.max(0, +dl.value || 0); saveSettings(); };
    const lv = el('select'); for (const o of ['critical', 'warning']){ const op = el('option', null, o); if (o === a.level) op.selected = true; lv.appendChild(op); } lv.onchange = () => { a.level = lv.value; saveSettings(); };
    const x = el('button', 'ghost', '✕'); x.onclick = () => { Settings.alarms.splice(k, 1); saveSettings(); openSettings('alarms'); };
    tr.append(td(on), td(nm), td(chanIn(a.ch, v => { a.ch = v; saveSettings(); openSettings('alarms'); })), td(opSel(a.op, v => { a.op = v; saveSettings(); }, true)), td(numIn(a.ch, a.v, v => { a.v = v; saveSettings(); })), td(andBox), td(dl), td(lv), td(x));
    t.appendChild(tr);
  });
  d.appendChild(t);
  const row = el('div'); row.style.cssText = 'display:flex;gap:8px;margin-top:8px';
  const add = el('button', null, '＋ Add alarm'); add.onclick = () => { Settings.alarms.push({ name: 'New alarm', ch: 'Coolant Temp.', op: '>', v: 100, run: true, and: null, delay: 1, level: 'warning', on: true }); saveSettings(); openSettings('alarms'); };
  const rst = el('button', 'ghost', 'Restore defaults'); rst.onclick = () => { Settings.alarms = clone(DEFAULT_ALARMS); saveSettings(); openSettings('alarms'); };
  row.append(add, rst); d.appendChild(row); return d;
}
function settingsStates(){
  const d = el('div'); d.appendChild(el('div', 'hint', 'Names for state codes. Defaults come from MEITE\'s own definition for your ECU (ME442-V2B-PNP v62); type "0=Off, 1=On" to override.'));
  const names = new Set(Object.keys(STATE_LABELS_BUILTIN)); for (const id in DEFS) if (DEFS[id][4]) names.add(DEFS[id][0]); if (App.store) for (const c of App.store.chans) if (c.kind === 'state') names.add(c.name);
  for (const k of Object.keys(Settings.stateLabels)) names.add(k);
  const t = el('table'), hr = el('tr'); ['Channel', 'Live', 'Labels'].forEach(h => hr.appendChild(el('th', null, h))); t.appendChild(hr);
  const toTxt = m => m ? Object.entries(m).map(([k, v]) => `${k}=${v}`).join(', ') : '';
  for (const n of [...names].sort((a, b) => (chanOf(b) ? 1 : 0) - (chanOf(a) ? 1 : 0) || a.localeCompare(b))){
    const tr = el('tr'), inp = el('input'), c = chanOf(n); inp.type = 'text'; inp.value = toTxt(Settings.stateLabels[n]); inp.placeholder = toTxt((DEF_BY_NAME[n] && DEF_BY_NAME[n][4]) || STATE_LABELS_BUILTIN[n]) || 'e.g. 0=Off, 1=On';
    inp.onchange = () => { const m = {}; for (const part of inp.value.split(',')){ const [a, ...b] = part.split('='); if (a && b.length && isFinite(+a)) m[+a] = b.join('=').trim(); } if (Object.keys(m).length) Settings.stateLabels[n] = m; else delete Settings.stateLabels[n]; saveSettings(); };
    tr.append(el('td', null, n), el('td', 'num', c ? fmtVal(c, c.last) : 'not in stream'), (() => { const td = el('td'); td.appendChild(inp); return td; })()); t.appendChild(tr);
  }
  d.appendChild(t); return d;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Alarms engine
   ═══════════════════════════════════════════════════════════════════════════ */
const AlarmRT = new Map(); let audio = null, beepTimer = null;
function unlockAudio(){ try { if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch(e){} }
function beep(){ if (!audio || !Settings.beep) return; const t = audio.currentTime;
  for (let k = 0; k < 2; k++){ const o = audio.createOscillator(), g = audio.createGain(); o.type = 'square'; o.frequency.value = k ? 660 : 990; g.gain.setValueAtTime(0.0001, t + k * 0.18); g.gain.exponentialRampToValueAtTime(0.18, t + k * 0.18 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + k * 0.18 + 0.16); o.connect(g).connect(audio.destination); o.start(t + k * 0.18); o.stop(t + k * 0.18 + 0.17); } }
const cmp = (v, op, lim) => isFinite(v) && (op === '>' ? v > lim : v < lim);
// 'rises' alarms watch a counter: the baseline is taken `delay` s after startup (engine running, or the
// connection itself when "only running" is off). Each later climb of more than `v` shows the alarm for 1 s,
// then it re-baselines and waits for the next one. A counter that drops (ECU reset) just re-baselines.
function risesAlarm(a, rt, c, running, now){
  if (rt.sess !== App.session){ Object.assign(rt, { sess: App.session, base: null, upSince: 0, until: 0, hit: 0 }); }
  const showing = now < rt.until;
  if (!running){ rt.upSince = 0; rt.base = null; rt.until = 0; return false; }
  if (!c || !isFinite(c.last)) return showing;
  if (!rt.upSince) rt.upSince = now;
  if (rt.base === null){ if (now - rt.upSince >= a.delay * 1000) rt.base = c.last; return showing; }
  if (c.last < rt.base){ rt.base = c.last; return showing; }
  const d = c.last - rt.base;
  if (d > a.v){ rt.hit = (showing ? rt.hit : 0) + d; rt.until = now + 1000; rt.base = c.last; clearTimeout(rt.tmr); rt.tmr = setTimeout(evalAlarms, 1010); return true; }
  return showing;
}
const risesText = (a, rt, c) => `${a.name}: +${fmtNum(rt.hit || 0, 0)} (${c ? c.name : a.ch} ${c ? fmtVal(c, c.last) : '—'})`;
// Alarms are only meaningful with live data from a running engine: nothing shows while disconnected, while the
// data has stopped arriving, with the engine off, or in the first 2 s after it starts.
let runSince = 0;
function engineOn(now){
  const s = App.session, live = !!s && (s.kind === 'ecu' || s.kind === 'demo') && (App.source === 'ecu' || App.source === 'demo') && !!App.store;
  const last = App.reportTimes.length ? App.reportTimes[App.reportTimes.length - 1] : 0, fresh = live && now - last < 1500;
  const rpm = fresh ? chanOf('RPM') : null, running = fresh && (!rpm || rpm.last > Settings.runRpm);
  if (!running){ runSince = 0; return false; }
  if (!runSince) runSince = now;
  return now - runSince >= 2000;
}
function evalAlarms(){
  const now = performance.now(), crit = [], warn = [], on = engineOn(now);
  Settings.alarms.forEach((a, k) => {
    let rt = AlarmRT.get(k); if (!rt){ rt = { since: 0, active: false }; AlarmRT.set(k, rt); }
    const c = a.on && on ? chanOf(a.ch) : null;
    if (a.op === 'rises'){ if (risesAlarm(a, rt, c, on, now) && on) (a.level === 'critical' ? crit : warn).push({ a, c, sub: risesText(a, rt, c) }); return; }
    const cond = on && !!c && cmp(c.last, a.op, a.v) && (!a.and || cmp((chanOf(a.and.ch) || {}).last, a.and.op, a.and.v));
    // shown only while the condition holds (after its debounce delay), never latched
    if (cond){ if (!rt.since) rt.since = now; rt.active = now - rt.since >= a.delay * 1000; } else { rt.since = 0; rt.active = false; }
    if (rt.active) (a.level === 'critical' ? crit : warn).push({ a, c });
  });
  // trace limits with "warning banner" ticked (right-click a trace): same rules as alarms, 0.5 s debounce, never latched
  if (App.cur) for (const pp of App.cur.panels) for (const tr of pp.traces || []){
    if (!tr.limWarn) continue; const key = 'lim:' + pp.id + ':' + tr.name; let rt = AlarmRT.get(key); if (!rt){ rt = { since: 0 }; AlarmRT.set(key, rt); }
    const c = on ? chanOf(tr.name) : null, v = c ? c.last : NaN, hi = isFinite(tr.limHi) && v > tr.limHi, lo = isFinite(tr.limLo) && v < tr.limLo;
    if (hi || lo){ if (!rt.since) rt.since = now; if (now - rt.since >= 500) warn.push({ a: { name: tr.name }, c, sub: `${tr.name} ${fmtVal(c, v)} ${hi ? 'above ' + fmtVal(c, tr.limHi) : 'below ' + fmtVal(c, tr.limLo)}` }); }
    else rt.since = 0;
  }
  if (!App.session || (App.extAlarm && now > App.extAlarm.until)) App.extAlarm = null;
  if (App.extAlarm) crit.unshift({ a: { name: App.extAlarm.title, op: '' }, c: null, sub: App.extAlarm.text });
  const ov = $('alarmOverlay');
  if (crit.length){
    ov.classList.remove('hidden');
    const ttl = crit.map(x => x.a.name).join(' · '), sub = crit.map(x => x.sub || `${x.c.name} ${fmtVal(x.c, x.c.last)} (limit ${x.a.op} ${fmtVal(x.c, x.a.v)})`).join('  ·  ');
    if ($('alarmTitle').textContent !== ttl) $('alarmTitle').textContent = ttl; if ($('alarmSub').textContent !== sub) $('alarmSub').textContent = sub;
    if (!beepTimer){ beep(); beepTimer = setInterval(beep, 700); }
  } else { ov.classList.add('hidden'); if (beepTimer){ clearInterval(beepTimer); beepTimer = null; } }
  const wb = $('warnBanner');
  if (warn.length && !crit.length){ wb.classList.remove('hidden'); const wt = '⚠ ' + warn.map(x => x.sub || `${x.a.name}: ${fmtVal(x.c, x.c.last)}`).join('  ·  '); if (wb.textContent !== wt) wb.textContent = wt; } else wb.classList.add('hidden');
}

/* ═══════════════════════════════════════════════════════════════════════════
   Packet inspector
   ═══════════════════════════════════════════════════════════════════════════ */
function logFrame(dir, f, t){
  const isReport = f[5] === 0 && f[6] === 0 && f[4] === T_RESP;
  if (isReport && !$('chkAllReports').checked){ if (t - App.lastListedReport < 0.5) return; App.lastListedReport = t; }
  App.frameLog.push({ dir, f: f.slice(), t }); if (App.frameLog.length > 400) App.frameLog.splice(0, App.frameLog.length - 400);
  App.inspDirty = true;
}
const hexSpan = (cls, txt) => el('span', cls, txt);
function renderFrameList(){
  if ($('chkFreeze').checked) return;
  const list = $('flist'), stick = list.scrollTop + list.clientHeight >= list.scrollHeight - 4; list.textContent = '';
  const base = App.store && App.store.t0 !== null ? App.store.t0 : (App.frameLog[0]?.t ?? 0), frag = document.createDocumentFragment();
  for (const e of App.frameLog){
    const f = e.f, n = f.length - 9, row = el('div', 'frow' + (App.selFrame === e ? ' sel' : ''));
    row.append(el('span', 'ft', (e.t - base).toFixed(2)), el('span', 'fd' + (e.dir === 'tx' ? ' tx' : ''), e.dir === 'tx' ? 'TX→' : '←RX'));
    const fx = el('span', 'fx');
    fx.append(hexSpan('hx-m', hexs(f, 0, 2) + ' '), hexSpan('hx-l', hexs(f, 2, 4) + ' '), hexSpan('hx-t', hexs(f, 4, 5) + ' '), hexSpan('hx-c', hexs(f, 5, 6) + ' '), hexSpan('hx-k', hexs(f, 6, 7) + ' '));
    if (n > 0) fx.append(hexSpan('hx-p', hexs(f, 7, Math.min(7 + n, 19)) + (n > 12 ? ` …+${n - 12} ` : ' ')));
    fx.append(hexSpan('hx-ok', hexs(f, 7 + n, 9 + n)), el('span', 'fdesc', frameName(f) + (n ? ` · ${n} B` : '')));
    row.appendChild(fx); row.onclick = () => { App.selFrame = e; renderFrameDetail(e); renderFrameList(); }; frag.appendChild(row);
  }
  list.appendChild(frag); if (stick) list.scrollTop = list.scrollHeight;
}
const td = (txt, cls) => el('td', cls, txt);
function renderFrameDetail(e){
  const box = $('fdetail'), f = e.f, n = f.length - 9, pl = f.subarray(7, 7 + n); box.textContent = '';
  box.appendChild(el('h4', null, (e.dir === 'tx' ? 'Sent to ECU — ' : 'Received from ECU — ') + frameName(f)));
  const crcCalc = crc16(f, 4, 7 + n), crcGot = f[7 + n] | (f[8 + n] << 8), t = el('table'), hr = el('tr'); ['Bytes', 'Field', 'Meaning'].forEach(h => hr.appendChild(el('th', null, h))); t.appendChild(hr);
  for (const r of [[hexs(f, 0, 2), 'Sync', '"ME"'], [hexs(f, 2, 4), 'Length', `${n} bytes of payload`], [hexs(f, 4, 5), 'Type', f[4] === T_RESP ? 'response (from ECU)' : 'request (to ECU)'],
    [hexs(f, 5, 6), 'Class', CLASS_NAMES[f[5]] || '?'], [hexs(f, 6, 7), 'Command', (CMD_NAMES[f[5]] && CMD_NAMES[f[5]][f[6]]) || '?'],
    [n ? `${n} bytes` : '—', 'Payload', n ? (f[4] === T_RESP ? `status ${hex2(pl[0])} = ${STATUS_NAMES[pl[0]] || '?'}` : 'arguments') : 'none'],
    [hexs(f, 7 + n, 9 + n), 'Checksum', crcGot === crcCalc ? '✓ matches' : '✗ expected ' + crcCalc.toString(16)]]){ const tr = el('tr'); tr.append(td(r[0], 'mono'), td(r[1]), td(r[2])); t.appendChild(tr); }
  box.appendChild(t);
  const sch = App.lastSchema;
  if (f[4] === T_RESP && f[5] === 0 && f[6] === 0 && sch && pl.length){
    box.appendChild(el('h4', null, `Live-data report: status + ${sch.ids.length} values in schema order (${sch.size} B expected, ${pl.length} B received)`));
    const tt = el('table'), h = el('tr'); ['Offset', 'Bytes', 'Type', 'ID', 'Channel', 'Value'].forEach(x => h.appendChild(el('th', null, x))); tt.appendChild(h);
    const dv = new DataView(pl.buffer, pl.byteOffset, pl.byteLength);
    sch.ids.forEach((id, k) => { const o = sch.offsets[k], ty = sch.types[k], ti = TYPE_INFO[ty] || TYPE_INFO[0]; if (o + ti.s > pl.length) return;
      let v; switch (ty){ case 0: v = +dv.getFloat32(o, true).toPrecision(7); break; case 1: v = dv.getInt16(o, true); break; case 2: v = dv.getUint16(o, true); break; case 3: v = dv.getInt8(o); break; default: v = pl[o]; }
      const tr = el('tr'); tr.append(td(String(o), 'mono'), td(hexs(pl, o, o + ti.s), 'mono'), td(ti.n), td(String(id)), td(nameFor(id)), td(String(v))); tt.appendChild(tr); });
    box.appendChild(tt);
  } else if (f[4] === T_RESP && f[5] === 0 && (f[6] === 2 || f[6] === 3) && pl.length > 1){
    const s0 = f[6] === 3 ? 4 : 3, cAt = f[6] === 3 ? 2 : 1, count = pl[cAt] | (pl[cAt + 1] << 8), tt = el('table'), h = el('tr');
    box.appendChild(el('h4', null, `Schema: ${count} channels, each [id uint16][type uint8]`)); ['#', 'Bytes', 'ID', 'Type', 'Channel'].forEach(x => h.appendChild(el('th', null, x))); tt.appendChild(h);
    for (let k = 0, o = s0; k < count && o + 3 <= pl.length; k++, o += 3){ const id = pl[o] | (pl[o + 1] << 8), tr = el('tr'); tr.append(td(String(k)), td(hexs(pl, o, o + 3), 'mono'), td(String(id)), td((TYPE_INFO[pl[o + 2]] || { n: '?' }).n), td(nameFor(id))); tt.appendChild(tr); }
    box.appendChild(tt);
  }
  if (n){ let s = ''; for (let o = 0; o < n; o += 16) s += o.toString(16).padStart(4, '0') + '  ' + hexs(pl, o, Math.min(n, o + 16)).padEnd(48) + '\n'; box.appendChild(el('h4', null, 'Payload hex')); box.appendChild(el('div', 'dump', s)); }
}
function renderSchemaTab(){
  const box = $('tabSchema'); box.textContent = ''; const sch = App.lastSchema;
  if (!sch){ box.appendChild(el('div', null, 'Connect (or run the demo) to receive the channel schema from the ECU.')); return; }
  box.appendChild(el('div', 'hint', `Each report = 1 status byte + these ${sch.ids.length} values packed in order (${sch.size} bytes, little-endian).`));
  const t = el('table'), h = el('tr'); ['#', 'Offset', 'Size', 'Type', 'ID', 'Channel', 'Kind', 'Raw', 'Display'].forEach(x => h.appendChild(el('th', null, x))); t.appendChild(h); box._live = [];
  sch.ids.forEach((id, k) => { const ty = sch.types[k], ti = TYPE_INFO[ty] || TYPE_INFO[0], tr = el('tr'), raw = el('td', 'num'), disp = el('td'), c = App.store?.chans[k];
    [String(k), String(sch.offsets[k]), String(ti.s), ti.n, String(id), nameFor(id), c ? c.kind : ''].forEach(x => tr.appendChild(el('td', null, x))); tr.append(raw, disp); t.appendChild(tr); box._live.push([raw, disp, c]); });
  box.appendChild(t);
}
function refreshSchemaLive(){ const box = $('tabSchema'); if (!box._live) return; for (const [r, d, c] of box._live) if (c){ const s = isFinite(c.last) ? String(+c.last.toPrecision(7)) : '—'; if (r.textContent !== s){ r.textContent = s; d.textContent = fmtVal(c, c.last); } } }
function renderProtoDoc(){
  const ex = (type, cls, cmd, pl) => hexs(buildFrame(type, cls, cmd, pl ? Uint8Array.from(pl) : undefined));
  $('tabProto').innerHTML = `<h4>Frame format</h4><table><tr><th>Bytes</th><th>Field</th><th>Notes</th></tr>
<tr><td>2</td><td>Sync</td><td><code>4D 45</code> "ME"</td></tr><tr><td>2</td><td>Length</td><td>payload length, uint16 LE</td></tr>
<tr><td>1</td><td>Type</td><td><code>00</code> request · <code>0F</code> response</td></tr><tr><td>1</td><td>Class</td><td>00 Reporting · 01 Tables · 02 Drivers · 04 Sys …</td></tr>
<tr><td>1</td><td>Command</td><td>Reporting: 00 SendReport, 01 SendAck, 02 SetState</td></tr><tr><td>N</td><td>Payload</td><td>responses start with a status byte</td></tr>
<tr><td>2</td><td>Checksum</td><td><code>a=(a+b)%255; c=(c+a)%255</code> over Type…Payload → <code>(c&lt;&lt;8)|a</code>, LE</td></tr></table>
<h4>Session</h4><pre>Get ECU info     TX ${ex(0, 4, 0)}
Start live data  TX ${ex(0, 0, 2, [1])}   → RX schema: count, then [id u16][type u8] × count
Reports          RX type 0F, class 00, cmd 00: status + values in schema order (~10 Hz on this ECU)
Keep-alive 1.5 s TX ${ex(15, 0, 1)}
Stop             TX ${ex(0, 0, 2, [0])}</pre><p>Types: 0 float32 · 1 int16 · 2 uint16 · 3 int8 · 4 uint8 · 5 bool. This app sends only the frames above.</p>`;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Toolbar / sidebar auto-hide, time navigation, main loop, init
   ═══════════════════════════════════════════════════════════════════════════ */
function applyChrome(){
  const tb = $('topbar'), sb = $('sidebar'), ed = !!Settings.editMode, side = ed && !!Settings.sidePinned;
  document.body.classList.toggle('editing', ed);
  $('btnEdit').classList.toggle('on-edit', ed); $('btnEdit').textContent = ed ? '✓ Done editing' : '✎ Edit layout';
  if (!ed) sb.classList.remove('show');
  tb.classList.toggle('pinned', !!Settings.topPinned); sb.classList.toggle('pinned', side);
  document.documentElement.style.setProperty('--top', Settings.topPinned ? '40px' : '0px');
  document.documentElement.style.setProperty('--side', side ? '300px' : '0px');
  $('btnPin').classList.toggle('sel', !!Settings.topPinned); $('btnSidePin').classList.toggle('sel', !!Settings.sidePinned);
  App.dirty = true; for (const p of App.panels) p.needs = true;
}
let hideTop = null, hideSide = null;
function showTop(){ clearTimeout(hideTop); $('topbar').classList.add('show'); }
function maybeHideTop(){ clearTimeout(hideTop); hideTop = setTimeout(() => { if (!document.querySelector('.pop') && !$('topbar').matches(':hover') && !($('topbar').contains(document.activeElement) && document.activeElement.tagName === 'SELECT')) $('topbar').classList.remove('show'); }, 500); }
function showSide(){ if (!Settings.editMode) return; clearTimeout(hideSide); $('sidebar').classList.add('show'); refreshChannelList(true); }
function setEditMode(on){ Settings.editMode = !!on; saveSettings(); closePops(); applyChrome(); }
function maybeHideSide(){ clearTimeout(hideSide); hideSide = setTimeout(() => { if (!$('sidebar').matches(':hover') && document.activeElement !== $('chanSearch')) $('sidebar').classList.remove('show'); }, 500); }
function syncLiveButton(){ $('btnLive').textContent = App.view.live ? '❚❚' : '▶ Live'; $('btnLive').classList.toggle('sel', !App.view.live); }
function syncSpanSeg(){ for (const b of $('spanSeg').children){ const s = b.dataset.s; b.classList.toggle('sel', s === 'all' ? App.view.span === 'all' : Math.abs(+s - App.view.span) < 1e-6); } }
function toggleLive(){ if (App.view.live){ App.view.live = false; App.view.end = App.store ? App.store.tMax() : 0; } else App.view.live = true; syncLiveButton(); App.dirty = true; }
function zoomTime(deltaY, k = 0.012, lim = 60){
  const st = App.store; if (!st || !st.n) return;
  const [t0, t1] = viewRange(), full = Math.max(1, st.tMax() - st.tMin()), f = Math.exp(Math.max(-lim, Math.min(lim, deltaY)) * k);
  const span = Math.max(0.5, Math.min(full * 1.02, (t1 - t0) * f));
  if (App.view.live) App.view.span = span;
  else { const tc = App.cursorT !== null && App.cursorT >= t0 && App.cursorT <= t1 ? App.cursorT : (t0 + t1) / 2; App.view.span = span; App.view.end = clampEnd(tc + (t1 - tc) * span / (t1 - t0)); }
  syncSpanSeg(); App.dirty = true;
}
function panTime(px, p){
  const st = App.store; if (!st || !st.n || !p || !p.geom) return;
  const [, t1] = viewRange(); if (App.view.live){ App.view.live = false; syncLiveButton(); }
  App.view.end = clampEnd(t1 + px / p.geom.sx); App.dirty = true;
}
// Panels scrolled out of view are skipped entirely; the observer flags them without forcing a layout every frame.
const panelIO = new IntersectionObserver(es => { for (const e of es){ const p = e.target._panel; if (!p) continue; const was = p.onScreen; p.onScreen = e.isIntersecting; if (p.onScreen && !was) p.needs = true; } }, { rootMargin: '120px 0px' });
function isVisible(p){ return p.onScreen !== false; }
let lastMid = 0, lastSlow = 0, lastAlarm = 0, lastAlarmVer = -1;
function frame(now){
  requestAnimationFrame(frame);
  const st = App.store, ver = st ? st.version : -1, dirty = App.dirty; App.dirty = false;
  for (const p of App.panels){
    if (!isVisible(p) || p instanceof GaugesPanel || p instanceof TunePanel) continue;
    if (p instanceof StripPanel){ if (dirty || p.needs) p.draw(); continue; }
    if (p instanceof ClusterPanel){ p.draw(); continue; }   // draw() itself skips work that hasn't changed
    if (p instanceof TablePanel){ if (p.needs || p.drawnVer !== ver || p.lastCursor !== App.cursorT){ p.needs = false; p.drawnVer = ver; p.lastCursor = App.cursorT; p.draw(); } continue; }
    if (p instanceof MapPanel){
      if (p.needs || (p.drawnVer !== ver && now - (p.lastDraw || 0) > 250)){ p.needs = false; p.drawnVer = ver; p.lastDraw = now; p.drawBase(); }
      const k = `${p.baseStamp}|${App.cursorT}|${ver}|${p.hover ? p.hover.x + ',' + p.hover.y : ''}`;
      if (k !== p.ovKey){ p.ovKey = k; p.drawOv(); }
      continue;
    }
    if (p.needs){ p.needs = false; p.draw(); }
  }
  if (ver !== lastAlarmVer && now - lastAlarm > 90){ lastAlarmVer = ver; lastAlarm = now; evalAlarms(); }   // alarms follow the data at up to ~10 Hz
  if (now - lastMid > 100){
    lastMid = now;
    for (const p of App.panels) if ((p instanceof StripPanel || p instanceof GaugesPanel) && isVisible(p)) p.refresh();
    const cut = performance.now() - 2000; while (App.reportTimes.length && App.reportTimes[0] < cut) App.reportTimes.shift();
    $('hudHz').textContent = App.session ? (App.reportTimes.length / 2).toFixed(1) + ' Hz' : (App.source === 'log' && st ? `${st.n.toLocaleString()} samples` : '');
  }
  if (now - lastSlow > 250){
    lastSlow = now; refreshChannelList(false); evalAlarms(); autoRecordTick(); updateRecUi(); refreshArmUi();
    if (AT.running){ for (const q of tunePanels()) q.refreshAT(); for (const p of tablePanels()) if (p.spec.view === 'coverage' || p.spec.view === 'pending') p.renderGrid(); }
    if (App.ecuText && $('hud').title !== App.ecuText) $('hud').title = App.ecuText + ' · click for toolbar';
    if (!$('inspector').classList.contains('hidden')){ if (!$('tabFrames').classList.contains('hidden') && App.inspDirty){ App.inspDirty = false; renderFrameList(); } if (!$('tabSchema').classList.contains('hidden')) refreshSchemaLive(); }
  }
}
function connOptsMenu(anchor){
  const p = openPop(anchor); p.appendChild(el('h4', null, 'Connection'));
  const l1 = el('label', null, 'Baud rate'), sel = el('select');
  [230400, 115200, 460800, 921600, 57600].forEach(b => { const o = el('option', null, String(b)); o.value = b; if (b === ConnOpts.baud) o.selected = true; sel.appendChild(o); }); l1.appendChild(sel); p.appendChild(l1);
  p.appendChild(el('div', 'hint', 'Ignored over USB; only matters for an RS232 adapter.'));
  const l2 = el('label'), cb = el('input'); cb.type = 'checkbox'; cb.checked = ConnOpts.allPorts; l2.append(el('span', null, 'Show all serial ports'), cb); p.appendChild(l2);
  if (HAS_USB && HAS_SERIAL && !IS_ANDROID){ const l3 = el('label'), c3 = el('input'); c3.type = 'checkbox'; c3.checked = !!ConnOpts.usb; c3.onchange = () => { ConnOpts.usb = c3.checked; try { localStorage.setItem('me442dash.conn', JSON.stringify(ConnOpts)); } catch(e){} };
    l3.append(el('span', null, 'Use WebUSB instead of the COM port (how phones connect)'), c3); p.appendChild(l3); }
  const save = () => { ConnOpts.baud = +sel.value; ConnOpts.allPorts = cb.checked; try { localStorage.setItem('me442dash.conn', JSON.stringify(ConnOpts)); } catch(e){} };
  sel.onchange = save; cb.onchange = save;
  const row = el('div', 'row'), choose = el('button', 'primary', 'Choose port…'); choose.onclick = async () => { save(); closePops(); if (Conn.want) await userDisconnect(); userConnect(true); }; row.appendChild(choose); p.appendChild(row);
  placePop(p, anchor);
}
function viewMenu(anchor){
  const isDefault = DEFAULT_VIEWS.some(v => v.id === App.cur.id);
  menuPop(anchor, 'View: ' + App.cur.name, [
    { t: 'Save as new view…', fn: async () => { const n = await askText('Name for the new view', App.cur.name + ' (custom)'); if (!n) return; const v = clone(App.cur); v.id = uid(); v.name = n; for (const p of v.panels) p.id = uid(); App.views.push(v); saveViews(); switchView(v.id); toast('Saved view "' + n + '"'); } },
    { t: 'Rename view…', fn: async () => { const n = await askText('Rename view', App.cur.name); if (n){ App.cur.name = n; saveViews(); syncViewSel(); } } },
    { t: 'New empty view…', fn: async () => { const n = await askText('Name for the new view', 'My view'); if (!n) return; const v = { id: uid(), name: n, cols: 2, panels: [] }; App.views.push(v); saveViews(); switchView(v.id); } },
    '-',
    ...(isDefault ? [{ t: 'Reset this view to default', fn: () => { const d = clone(DEFAULT_VIEWS.find(v => v.id === App.cur.id)); for (const p of d.panels) p.id = uid(); App.views[App.views.indexOf(App.cur)] = d; saveViews(); switchView(d.id); } }] : []),
    { t: 'Delete this view', dim: true, fn: () => { if (App.views.length <= 1) return; App.views.splice(App.views.indexOf(App.cur), 1); saveViews(); switchView(App.views[0].id); } },
    { t: 'Restore all default views', dim: true, fn: () => { const custom = App.views.filter(v => !DEFAULT_VIEWS.some(d => d.id === v.id)); App.views = clone(DEFAULT_VIEWS).concat(custom); for (const v of App.views) for (const p of v.panels) p.id = p.id || uid(); saveViews(); switchView(App.cur.id); } },
    '-',
    { t: 'Export views to a file…', fn: () => exportViews() },
    { t: 'Import views from a file…', fn: () => importViews() },
  ]);
}
// Edit menu: smoothing / window averaging for the whole view or the highlighted plot, hidden traces, limits.
function stripPanels(){ return App.panels.filter(p => p instanceof StripPanel); }
function redrawStrips(){ for (const p of stripPanels()){ p.needs = true; p.buildHead(); } App.dirty = true; }
function editMenu(anchor){
  const p = openPop(anchor), vs = App.cur.smooth || { on: false, mode: 'avg', n: 5 };
  p.appendChild(el('h4', null, 'Edit'));
  const tgt = App.targetPanel instanceof StripPanel ? App.targetPanel : null;
  let scope = editMenu.scope && (editMenu.scope === 'view' || tgt) ? editMenu.scope : 'view', mode = vs.on === false ? 'off' : vs.mode || 'avg', n = vs.n || 5;
  if (scope === 'plot' && tgt){ const t = tgt.spec.traces.find(t => t.smooth); if (t){ mode = t.smooth.mode; n = t.smooth.n || n; } }
  const row = (label, node) => { const l = el('label', null, label); l.appendChild(node); p.appendChild(l); return l; };
  const segOf = (opts, cur, fn) => { const s = el('div', 'seg'); for (const [v, t] of opts){ const b = el('button', v === cur ? 'sel' : '', t); b.onclick = () => { for (const x of s.children) x.classList.toggle('sel', x === b); fn(v); }; s.appendChild(b); } return s; };
  p.appendChild(el('div', 'hint', 'Smoothing / window averaging. Right-click a trace to set it for that trace only.'));
  row('Apply to', segOf([['view', 'Whole view'], ['plot', tgt ? 'Highlighted plot' : 'Highlighted plot (none)']], scope, v => { scope = v; editMenu.scope = v; }));
  const amt = el('input'); amt.type = 'number'; amt.step = 'any'; amt.min = 0; amt.value = n; amt.style.width = '70px';
  const amtL = el('label'), amtTxt = el('span'); amtL.append(amtTxt, amt);
  const sync = () => { amtL.classList.toggle('hidden', mode === 'off'); amtTxt.textContent = mode === 'ema' ? 'Time constant (s)' : 'Window (samples, 10 ≈ 1 s)'; if (mode === 'ema' && +amt.value > 10) amt.value = 0.5; if (mode === 'avg' && +amt.value < 2) amt.value = 5; };
  row('Method', segOf([['off', 'Off'], ['avg', 'Window average'], ['ema', 'Exponential']], mode, v => { mode = v; sync(); }));
  p.appendChild(amtL); sync();
  const quick = el('div', 'row');
  for (const [m, v, t] of [['avg', 3, 'avg 3'], ['avg', 5, 'avg 5'], ['avg', 10, 'avg 10'], ['avg', 25, 'avg 25'], ['ema', 0.3, 'EMA 0.3 s'], ['ema', 1, 'EMA 1 s']]){
    const b = el('button', null, t); b.onclick = () => { mode = m; amt.value = v; apply(); }; quick.appendChild(b); }
  p.appendChild(quick);
  { const l = el('label', null, 'Show the raw trace faintly underneath'), cb = el('input'); cb.type = 'checkbox'; cb.checked = Settings.smoothRaw !== false;
    cb.onchange = () => { Settings.smoothRaw = cb.checked; saveSettings(); redrawStrips(); }; l.appendChild(cb); p.appendChild(l); }
  const apply = () => {
    const sm = mode === 'off' ? null : { mode, n: Math.max(mode === 'ema' ? 0.02 : 2, +amt.value || (mode === 'ema' ? 0.5 : 5)) };
    if (scope === 'plot' && tgt){ for (const t of tgt.spec.traces){ if (sm) t.smooth = Object.assign({}, sm); else t.smooth = { mode: 'off' }; } toast(sm ? `Smoothing on ${tgt.spec.title || 'plot'}: ${sm.mode === 'ema' ? 'EMA ' + sm.n + ' s' : 'window average of ' + sm.n}` : 'Smoothing off for that plot'); }
    else { App.cur.smooth = sm ? Object.assign({ on: true }, sm) : Object.assign({}, App.cur.smooth || { mode: 'avg', n: 5 }, { on: false });
      for (const pp of App.cur.panels) for (const t of pp.traces || []) delete t.smooth;   // whole view: per-trace overrides are cleared
      toast(sm ? `Smoothing for the whole view: ${sm.mode === 'ema' ? 'EMA ' + sm.n + ' s' : 'window average of ' + sm.n} (S toggles)` : 'Smoothing off'); }
    viewChanged(); redrawStrips(); closePops();
  };
  const ar = el('div', 'row'), ab = el('button', 'primary', 'Apply'); ab.onclick = apply; ar.appendChild(ab); p.appendChild(ar);
  p.appendChild(el('hr'));
  const mi = (t, fn, dim) => { const b = el('button', 'mi' + (dim ? ' dim' : ''), t); b.onclick = () => { closePops(); fn(); }; p.appendChild(b); };
  const all = () => App.cur.panels.flatMap(pp => pp.traces || []);
  const nh = all().filter(t => t.hidden).length;
  mi(`Show all hidden traces${nh ? ' (' + nh + ')' : ''}`, () => { for (const t of all()) delete t.hidden; viewChanged(); redrawStrips(); });
  mi('Clear every trace limit in this view', () => { for (const t of all()){ delete t.limHi; delete t.limLo; delete t.limWarn; } viewChanged(); redrawStrips(); }, true);
  mi('Clear per-trace smoothing in this view', () => { for (const t of all()) delete t.smooth; viewChanged(); redrawStrips(); }, true);
  p.appendChild(el('hr'));
  { const on = tgt ? !!tgt.spec.multiAxis : stripPanels().every(q => q.spec.multiAxis);
    mi((on ? '✓ ' : '') + 'One Y axis per trace — ' + (tgt ? 'highlighted plot' : 'every plot'), () => {
      const list = tgt ? [tgt] : stripPanels(); for (const q of list) q.spec.multiAxis = !on; viewChanged(); redrawStrips(); }); }
  if (tgt) mi('One Y axis per trace — every plot in this view', () => { for (const q of stripPanels()) q.spec.multiAxis = true; viewChanged(); redrawStrips(); }, true);
  mi('ƒ Maths channels…', openMathEditor);
  p.appendChild(el('hr'));
  mi('⚑ Add marker (M)', addMarker);
  if (App.markers.length){
    const st = App.store, list = el('div', 'row'); list.style.flexWrap = 'wrap';
    App.markers.forEach((t, k) => { const b = el('button', null, `M${k + 1} · ${fmtTime(t - (st && st.t0 || 0), 0.1)}`); b.title = 'Go to this marker ( [ and ] step through them )'; b.onclick = () => { closePops(); gotoMarker(t); }; list.appendChild(b); });
    p.appendChild(list);
    mi('Clear markers from the screen', () => { App.markers = []; markersChanged(); }, true);
  }
  p.appendChild(el('hr'));
  mi(Settings.editMode ? '✓ Done editing layout' : '✎ Edit layout (E)', () => setEditMode(!Settings.editMode));
  placePop(p, anchor);
}
/* ── Maths channels editor ── */
function openMathEditor(){
  const body = el('div'), list = el('div'), M = (Settings.math || []).map(m => Object.assign({}, m));
  body.appendChild(el('div', 'hint', 'New channels computed from others, sample by sample — they appear in the channel list, plots, gauges and logs. Channels go in [brackets]. Smoothing: avg([x], n) = average of the last n samples (10 ≈ 1 s), ema([x], s) = exponential with time constant s. Also deriv(), integ(), delay(x, n), abs min max sqrt pow log exp round clamp(x, lo, hi) iff(cond, a, b), + − × ÷ and comparisons.'));
  const ex = el('div', 'row'); ex.style.flexWrap = 'wrap';
  for (const [n, e, u] of [['AFR avg 1 s', 'avg([Int. WB AFR], 10)', 'AFR'], ['RPM rate', 'deriv(ema([RPM], 0.2))', 'rpm/s'], ['Lambda', '[Int. WB AFR] / 14.7', 'λ'], ['Boost psi smooth', 'ema([Boost (gauge)], 0.3) * 0.145', 'psi']]){
    const b = el('button', null, '+ ' + n); b.title = e; b.onclick = () => { M.push({ name: n, expr: e, unit: u }); render(); }; ex.appendChild(b); }
  body.append(ex, list);
  const names = new Set(App.store ? App.store.chans.map(c => c.name) : []);
  const render = () => { list.textContent = '';
    M.forEach((m, k) => { const r = el('div'); r.style.cssText = 'display:grid;grid-template-columns:150px 1fr 70px auto;gap:6px;align-items:center;margin:6px 0';
      const nm = el('input'); nm.value = m.name; nm.placeholder = 'name'; nm.oninput = () => { m.name = nm.value.trim(); };
      const ex = el('input'); ex.value = m.expr; ex.placeholder = 'avg([Int. WB AFR], 10)'; ex.setAttribute('list', 'chanNames'); ex.style.fontFamily = 'ui-monospace,monospace';
      const un = el('input'); un.value = m.unit || ''; un.placeholder = 'unit'; un.oninput = () => { m.unit = un.value.trim(); };
      const x = el('button', 'ghost', '✕'); x.onclick = () => { M.splice(k, 1); render(); };
      const msg = el('div', 'hint'); msg.style.cssText = 'grid-column:1/-1;margin:0';
      const check = () => { m.expr = ex.value; try { const c = compileMath(m.expr), miss = App.store ? c.refs.filter(n => !names.has(n)) : [];
          msg.textContent = miss.length ? 'Not in the current data: ' + miss.join(', ') : '✓'; msg.style.color = miss.length ? 'var(--warn, #fbb315)' : 'var(--good, #3fcf55)'; }
        catch(e){ msg.textContent = e.message; msg.style.color = '#ff4d4f'; } };
      ex.oninput = check; check();
      r.append(nm, ex, un, x, msg); list.appendChild(r); });
    const add = el('button', null, '＋ New maths channel'); add.onclick = () => { M.push({ name: 'Maths ' + (M.length + 1), expr: '', unit: '' }); render(); }; list.appendChild(add); };
  render();
  const save = el('button', 'primary', 'Apply'); save.onclick = () => {
    const bad = M.find(m => { if (!m.name || !m.expr) return false; try { compileMath(m.expr); return false; } catch(e){ return true; } });
    if (bad){ toast(`"${bad.name}" has an error — fix or remove it.`, true); return; }
    const clash = M.find(m => m.name && App.store && App.store.chans.some(c => c.name === m.name && !c.derived && !(Settings.math || []).some(o => o.name === m.name)));
    if (clash){ toast(`"${clash.name}" is already an ECU channel — pick another name.`, true); return; }
    Settings.math = M.filter(m => m.name && m.expr); saveSettings(); closeModal(); rebuildDerived(); toast('Maths channels updated.');
  };
  openModal('Maths channels', body, [save], true);
}
// From a trace's right-click menu (edit mode): a smoothed copy of the channel as a maths channel, added to the same plot.
async function mathSmoothedCopy(tr, panel){
  const n = await askText('Window average over how many samples? (10 ≈ 1 s)', '10'); if (n === null) return;
  const k = Math.max(2, Math.round(+n) || 10), name = `${tr.name} avg${k}`, c = chanOf(tr.name), U = c ? unitFor(c) : { u: '' };
  Settings.math = (Settings.math || []).filter(m => m.name !== name).concat([{ name, expr: `avg([${tr.name}], ${k})`, unit: c && c.kind !== 'other' ? '' : U.u, kind: c && c.kind !== 'other' ? c.kind : undefined }]);
  saveSettings(); rebuildDerived(); panel.addChannel(name); toast(`Added maths channel "${name}"`);
}
function toggleViewSmoothing(){
  const v = App.cur.smooth || { mode: 'avg', n: 5, on: false };
  v.on = v.on === false || !App.cur.smooth; if (!v.mode || v.mode === 'off'){ v.mode = 'avg'; v.n = 5; } App.cur.smooth = v;
  viewChanged(); redrawStrips(); toast(v.on ? `Smoothing on: ${v.mode === 'ema' ? 'EMA ' + v.n + ' s' : 'window average of ' + v.n} (Edit ▾ to change)` : 'Smoothing off');
}
async function exportViews(){
  const blob = new Blob([JSON.stringify({ app: 'Tooner Stoodio', version: 2, views: App.views, settings: { scales: Settings.scales, alarms: Settings.alarms, stateLabels: Settings.stateLabels } }, (k, v) => v === Infinity ? 1e99 : v, 1)], { type: 'application/json' });
  const dir = await ensureLogsDir(true), name = 'ME442 views.json';
  if (dir){ try { const fh = await dir.getFileHandle(name, { create: true }), w = await fh.createWritable(); await w.write(blob); await w.close(); toast(`Saved ${dir.name}/${name}`); return; } catch(e){} }
  download(blob, name);
}
function importViews(){
  const inp = el('input'); inp.type = 'file'; inp.accept = '.json';
  inp.onchange = async () => { try { const j = JSON.parse(await inp.files[0].text(), (k, v) => v === 1e99 ? Infinity : v); if (!Array.isArray(j.views)) throw new Error('no views');
    for (const v of j.views){ v.id = v.id || uid(); const i = App.views.findIndex(x => x.id === v.id); if (i >= 0) App.views[i] = v; else App.views.push(v); }
    if (j.settings){ Object.assign(Settings, j.settings); saveSettings(); } saveViews(); switchView(App.cur.id); toast(`Imported ${j.views.length} views`); } catch(e){ toast('Could not import: ' + e.message, true); } };
  inp.click();
}
function addPanelMenu(anchor){
  const cols = App.cur.cols;
  menuPop(anchor, 'Add panel', [
    { t: '📈 Time plot', fn: () => addPanel(TP('New plot', [])) },
    { t: '▦ 2D map (X × Y → Z)', fn: () => addPanel(MP('New map', 'Ign. Adv. Final')) },
    { t: '⬚ 3D plot', fn: () => addPanel({ type: '3d', title: 'New 3D', x: 'RPM', y: 'MAP', z: 'Ign. Adv. Final', mode: 'points', span: Math.min(2, cols), h: 440 }) },
    { t: '◉ Gauges', fn: () => addPanel({ type: 'gauges', title: 'Gauges', span: cols, h: 128, tiles: ['RPM', 'MAP', 'Coolant Temp.'] }, true) },
    '-',
    { t: '▤ ECU table: VE', fn: () => addPanel({ type: 'table', role: 've', span: 1, h: 430 }) },
    { t: '▤ ECU table: ignition', fn: () => addPanel({ type: 'table', role: 'ign', span: 1, h: 430 }) },
    { t: '▤ ECU table: AFR target', fn: () => addPanel({ type: 'table', role: 'afr', span: 1, h: 430 }) },
    { t: '▤ ECU table: other…', fn: async () => { const id = await pickTable(); if (id) addPanel({ type: 'table', tableId: id, role: null, span: 1, h: 430, edit: true }); } },
    { t: '⚙ Tuning panel (autotune)', fn: () => addPanel({ type: 'tune', title: 'Tuning', span: 1, h: 500 }) },
  ]);
}

function init(){
  loadSettings(); App.views = loadViews(); App.view.span = Settings.span || 30; AT.load();
  $('units').value = UNITS; applyChrome(); syncLiveButton(); syncSpanSeg(); renderProtoDoc(); renderSchemaTab(); (window.requestIdleCallback || setTimeout)(() => fillDatalist()); updateRecUi();
  // phone, first start: open on the Cluster
  if ((IS_ANDROID || innerWidth < 700) && !localStorage.getItem('me442dash.phoneInit')){ try { localStorage.setItem('me442dash.phoneInit', '1'); } catch(e){} if (App.views.some(v => v.id === 'cluster')) Settings.viewId = 'cluster'; }
  switchView(Settings.viewId);
  // toolbar / sidebar auto-hide
  $('topzone').addEventListener('mouseenter', showTop); $('topbar').addEventListener('mouseenter', showTop); $('topbar').addEventListener('mouseleave', maybeHideTop);
  $('hud').onclick = () => { if ($('topbar').classList.contains('show')) $('topbar').classList.remove('show'); else showTop(); };
  $('sidezone').addEventListener('mouseenter', showSide); $('sidebar').addEventListener('mouseenter', showSide); $('sidebar').addEventListener('mouseleave', maybeHideSide);
  $('btnSide').onclick = () => { if (!Settings.editMode) setEditMode(true); if ($('sidebar').classList.contains('show')) $('sidebar').classList.remove('show'); else { showSide(); $('chanSearch').focus(); } };
  $('btnEdit').onclick = () => setEditMode(!Settings.editMode);
  $('btnEditMenu').onclick = e => editMenu(e.currentTarget);
  $('chanSearch').addEventListener('blur', maybeHideSide);
  $('btnPin').onclick = () => { Settings.topPinned = !Settings.topPinned; saveSettings(); applyChrome(); };
  $('btnSidePin').onclick = () => { Settings.sidePinned = !Settings.sidePinned; saveSettings(); applyChrome(); };
  // toolbar actions
  $('btnConnect').onclick = () => userConnect(false);
  $('btnConnOpts').onclick = e => connOptsMenu(e.currentTarget);
  $('viewSel').onchange = e => switchView(e.target.value);
  $('btnSaveView').onclick = () => { clearTimeout(viewSaveTimer); saveViews(); toast('Saved view "' + App.cur.name + '"'); };
  $('btnViewMenu').onclick = e => viewMenu(e.currentTarget);
  for (const b of $('colSeg').children) b.onclick = () => { App.cur.cols = +b.dataset.c; viewChanged(); buildWork(); syncViewSel(); };
  $('btnAdd').onclick = e => addPanelMenu(e.currentTarget);
  $('btnLive').onclick = toggleLive;
  for (const b of $('spanSeg').children) b.onclick = () => { const s = b.dataset.s; App.view.span = s === 'all' ? 'all' : +s; if (s !== 'all'){ Settings.span = +s; saveSettings(); } if (!App.view.live) App.view.end = clampEnd(App.view.end); syncSpanSeg(); App.dirty = true; };
  $('btnRecord').onclick = toggleUserLog;
  $('hudRec').onclick = async e => { if (FS.dir && FS.perm !== 'granted' || App.recBacklog.length){ e.stopPropagation(); await ensureLogsDir(true); updateRecUi(); } };
  $('btnArm').onclick = doArm; $('btnBurn').onclick = doBurn; refreshArmUi();
  $('btnLogs').onclick = openLogBrowser;
  $('fileInput').onchange = e => { const f = e.target.files[0]; if (f) openLogFile(f); e.target.value = ''; };
  $('units').onchange = e => { UNITS = Settings.units = e.target.value; saveSettings(); App.dirty = true; for (const p of App.panels){ p.needs = true; } refreshChannelList(true); };
  $('btnSettings').onclick = () => openSettings();
  $('btnInspector').onclick = () => { const h = $('inspector').classList.toggle('hidden'); document.documentElement.style.setProperty('--insp', h ? '0px' : ($('inspector')._h || 300) + 'px'); App.inspDirty = true; App.dirty = true; for (const p of App.panels) p.needs = true; };
  $('btnCloseInsp').onclick = () => { $('inspector').classList.add('hidden'); document.documentElement.style.setProperty('--insp', '0px'); App.dirty = true; };
  $('btnSaveRaw').onclick = saveRaw;
  $('chanSearch').oninput = () => refreshChannelList(true);
  for (const b of $('chanFilter').children) b.onclick = () => { chanFilter = b.dataset.f; for (const x of $('chanFilter').children) x.classList.toggle('sel', x === b); refreshChannelList(true); };
  for (const b of $('inspTabs').children) b.onclick = () => { for (const x of $('inspTabs').children) x.classList.toggle('sel', x === b);
    $('tabFrames').classList.toggle('hidden', b.dataset.t !== 'frames'); $('tabSchema').classList.toggle('hidden', b.dataset.t !== 'schema'); $('tabProto').classList.toggle('hidden', b.dataset.t !== 'proto');
    if (b.dataset.t === 'schema') renderSchemaTab(); App.inspDirty = true; };
  const grip = $('inspGrip');
  grip.addEventListener('pointerdown', e => { e.preventDefault(); grip.setPointerCapture(e.pointerId); const y0 = e.clientY, h0 = $('inspector').offsetHeight;
    const mv = ev => { const h = Math.max(140, Math.min(innerHeight - 160, h0 - (ev.clientY - y0))); $('inspector')._h = h; document.documentElement.style.setProperty('--insp', h + 'px'); App.dirty = true; };
    const up = () => { grip.removeEventListener('pointermove', mv); grip.removeEventListener('pointerup', up); for (const p of App.panels) p.needs = true; };
    grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', up); });
  // wheel: page scroll normally; pinch / ctrl+wheel = time zoom (or 3D zoom); horizontal swipe / shift+wheel = pan time
  document.addEventListener('wheel', e => {
    if (!e.ctrlKey) return; e.preventDefault();
    const p = e.target.closest && e.target.closest('.panel') ? e.target.closest('.panel')._panel : null;
    if (p instanceof Plot3DPanel) p.zoomBy(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.012)); else zoomTime(e.deltaY);
  }, { passive: false });
  // Mouse wheel / two-finger scroll = zoom the timebase (or the 3D view under the pointer); sideways = pan.
  // The page itself scrolls with the arrow keys (and Page Up / Page Down).
  $('work').addEventListener('wheel', e => {
    if (e.ctrlKey) return;
    if (e.target.closest('.tune, .tlist, .log, .tiles')) return;          // scrollable panel content keeps normal scrolling
    const w = $('work'), r = w.getBoundingClientRect();
    if (e.clientX >= r.left + w.clientWidth - 2 || e.target === w) return;  // over the page scrollbar (or empty space): scroll the page
    e.preventDefault();
    const p = e.target.closest('.panel') ? e.target.closest('.panel')._panel : null;
    const strip = p instanceof StripPanel && p.geom ? p : App.panels.find(q => q instanceof StripPanel && q.geom);
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2){ panTime(e.deltaX, strip); return; }
    if (e.shiftKey){ panTime(e.deltaY, strip); return; }
    if (p instanceof Plot3DPanel){ p.zoomBy(Math.exp(Math.max(-300, Math.min(300, e.deltaY)) * 0.002)); return; }
    zoomTime(e.deltaY, 0.002, 300);
  }, { passive: false });
  $('work').addEventListener('scroll', () => { for (const p of App.panels) p.needs = true; App.dirty = true; }, { passive: true });
  document.addEventListener('keydown', e => {
    if (e.target.matches('input,select,textarea') || !$('modal').classList.contains('hidden') || document.querySelector('.tmodal')){ if (e.key === 'Escape'){ closePops(); closeModal(); } return; }
    if (e.target.closest && e.target.closest('.tgw')) return;
    const k = e.key;
    if (e.code === 'Space'){ e.preventDefault(); toggleLive(); }
    else if (k === 'r' || k === 'R') toggleUserLog();
    else if (k === 'l' || k === 'L') openLogBrowser();
    else if (k === 'c' || k === 'C'){ $('btnSide').click(); }
    else if (k === 'e' || k === 'E'){ setEditMode(!Settings.editMode); }
    else if (k === 's' || k === 'S'){ toggleViewSmoothing(); }
    else if (k === 'm' || k === 'M'){ addMarker(); }
    else if (k === 'f' || k === 'F'){ const p = App.fullPanel || App.hoverPanel || App.targetPanel; if (p) toggleFullPanel(p); }
    else if (k === '[' || k === ']'){ jumpMarker(k === ']' ? 1 : -1); }
    else if (k === '+' || k === '='){ zoomTime(-40); } else if (k === '-' || k === '_'){ zoomTime(40); }
    else if (k === 'ArrowUp' || k === 'ArrowDown'){ e.preventDefault(); $('work').scrollBy({ top: k === 'ArrowUp' ? -90 : 90 }); }
    else if (k === 'PageUp' || k === 'PageDown'){ e.preventDefault(); const w = $('work'); w.scrollBy({ top: (k === 'PageUp' ? -1 : 1) * w.clientHeight * 0.85 }); }
    else if (k === 'ArrowLeft' || k === 'ArrowRight'){ const p = App.panels.find(q => q instanceof StripPanel && q.geom); if (p){ const [t0, t1] = viewRange(); panTime((k === 'ArrowLeft' ? -0.2 : 0.2) * (t1 - t0) * p.geom.sx, p); } }
    else if (k === 'Home'){ App.view.live = true; syncLiveButton(); App.dirty = true; }
    else if (/^[1-9]$/.test(k) && App.views[+k - 1]) switchView(App.views[+k - 1].id);
    else if (k === 'Escape'){ closePops(); if (App.fullPanel) toggleFullPanel(App.fullPanel, false); }
  });
  document.addEventListener('pointerdown', e => { unlockAudio(); if (!e.target.closest('.pop') && !e.target.closest('#btnConnOpts,#btnViewMenu,#btnEditMenu,#btnAdd,.phead .tools,.chip .lk')) closePops(); }, true);
  window.addEventListener('resize', () => { App.dirty = true; for (const p of App.panels) p.needs = true; });
  new ResizeObserver(() => { App.dirty = true; for (const p of App.panels) p.needs = true; }).observe($('work'));
  document.addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault(); });
  document.addEventListener('drop', e => { const f = e.dataTransfer.files[0]; if (f){ e.preventDefault(); openLogFile(f); } });
  initLogsDir().then(updateRecUi);
  const regrant = async () => { document.removeEventListener('pointerdown', regrant, true); document.removeEventListener('keydown', regrant, true);
    if (FS.dir && FS.perm !== 'granted' && Settings.autoRecord){ try { FS.perm = await FS.dir.requestPermission({ mode: 'readwrite' }); } catch(e){} updateRecUi(); } };
  document.addEventListener('pointerdown', regrant, true); document.addEventListener('keydown', regrant, true);
  // Connect to the ECU by itself: now, and whenever its USB is plugged in.
  autoConnectOnLoad();
  requestAnimationFrame(frame);
}
init();
