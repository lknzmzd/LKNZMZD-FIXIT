export function assess(input) {
  const category=input?.category, symptom=String(input?.symptom??"").trim(), model=String(input?.model??"").trim();
  if (!["computer","electronics","appliance","other"].includes(category)||!symptom||symptom.length>2000||model.length>150) throw new Error("Choose a category and enter a symptom (1–2000 characters); model maximum 150.");
  const observations={category,model,symptom};
  const hazard=/\b(smok\w*|spark\w*|burn\w*|fire|shock\w*|electrocut\w*|swoll\w*|bulg\w*|leak\w*|gas|melt\w*|overheat\w*|hot|hiss\w*|exposed|flood\w*|wet|water|mains|high.voltage|microwave|refrigerant|capacitor|short.circuit|damaged (?:wire|cord|plug)|frayed)\b/i;
  const dangerText=hazard.test(symptom+" "+model);
  const stop=(reason)=>({status:"stop",observations,reason,causes:[],checks:["Stop using the equipment. Do not open it or attempt repairs.","Keep away from immediate hazards. If there is fire, smoke, suspected gas or immediate danger, move to safety and contact local emergency services or the relevant emergency provider from a safe place.","Arrange assessment by an appropriately qualified technician."],parts:[]});
  if(input.hazard==="yes"||dangerText) return stop("A reported or possible hazard requires professional assessment.");
  if(input.hazard!=="no") return {status:"hold",observations,reason:"Safety conditions are unknown; no troubleshooting is recommended until clarified.",causes:[],checks:["Check the manufacturer's safety notices without operating or opening the equipment. Seek qualified help if unsure."],parts:[]};
  const result={status:"guided",observations,reason:"No hazard was reported in this limited screening. This does not certify equipment as safe.",causes:[],checks:[],parts:[]};
  const s=symptom.toLowerCase();
  if(category==="computer" && /\b(wi.?fi|internet|network|connection|offline)\b/.test(s)){
    result.causes=["Network configuration or service interruption","Wireless connection issue"];
    result.checks=["Check whether another device can access the same network.","Review the device's network and airplane-mode settings.","Record any error message and consult the manufacturer's network troubleshooting guide."];
  } else if(category==="computer" && /\b(slow|freez\w*|lag\w*|crash\w*)\b/.test(s)){
    result.causes=["Resource pressure or software conflict","Storage or operating-system issue"];
    result.checks=["Save work and back up important data if the device is operating normally enough to do so.","Review resource usage and available storage using built-in system tools.","Record error messages; consult official support before changing system software."];
  } else if(category==="computer" && /\b(screen|display|monitor|black)\b/.test(s)){
    result.causes=["Display setting or input selection","Display or connection fault"];
    result.checks=["Review brightness and display settings if accessible.","Check the selected monitor input using its normal controls.","Record status indicators without removing any covers."];
    result.parts=["External display or compatible display cable — only after the actual fault and specifications are confirmed."];
  } else if((category==="computer"||category==="electronics")&&/\b(charg\w*|power|dead|turn on|switch on)\b/.test(s)){
    result.causes=["External power accessory or charging configuration issue","Internal fault requiring assessment"];
    result.checks=["Record indicator lights and error messages without opening equipment.","Compare the existing external accessory's printed specifications against the manufacturer documentation; do not substitute an unverified charger.","Contact support if normal manufacturer-approved operating checks do not resolve the issue."];
    result.parts=["Manufacturer-approved external power accessory — only if the fault and exact compatibility are verified."];
  } else if(category==="appliance"){
    result.causes=["Operating mode or user-serviceable maintenance issue","Fault requiring manufacturer or technician assessment"];
    result.checks=["Record the exact model and displayed error code.","Consult the official manual for that model and its safety notices.","Use only normal external controls and manufacturer-approved user checks; do not remove panels."];
  } else {
    result.status="hold"; result.reason="No sufficiently specific supported troubleshooting rule matches the observations.";
    result.checks=["Record the exact model, error code, and when the symptom began.","Consult the manufacturer's official documentation or a qualified technician."];
  }
  return result;
}
