/*
FreeCodeCamp / Javascript Certification / Objects
Lab: Build a Cargo Manifest Validator
COMPLETED
*/

// Changes lbs to kgs, if applicable
function normalizeUnits(manifest) {
  let weightKg;
  if(manifest.unit === "lb"){
    // convert lb to kg, recalc. weight
    weightKg = manifest.weight * 0.45;
  }
  else{
    // keep kg and weight in kg
    weightKg = manifest.weight;
  }
  return {
    containerId: manifest.containerId,
    destination: manifest.destination,
    weight: weightKg,
    unit: "kg",
    hazmat: manifest.hazmat
  };
}

// Validates manifest has no missing or invalid values of properties
function validateManifest(manifest) {

    // 1. Checking containerId
    let result_containerId;
    if(!manifest.hasOwnProperty("containerId")){
        result_containerId = "Missing";
    }
    else if(Number.isInteger(manifest.containerId) && manifest.containerId > 0){
        result_containerId = manifest.containerId;
    }
    else result_containerId = "Invalid";

    // 2. checking destination
    let result_destination;
    if(!manifest.hasOwnProperty("destination")){
        result_destination = "Missing";
    }
    else if(typeof manifest.destination === "string" && manifest.destination.trim().length > 0){
        result_destination = manifest.destination;
    }
    else result_destination = "Invalid";
  
    // 3. checking weight
    let result_weight;
    if(!manifest.hasOwnProperty("weight")){
        result_weight = "Missing";
    }
    else if(Number.isInteger(manifest.weight) && manifest.weight > 0){
        result_weight = manifest.weight;
    }
    else result_weight = "Invalid";

    // 4. checking unit
    let result_unit;
    if(!manifest.hasOwnProperty("unit")){
        result_unit = "Missing";
    }
    else if(typeof manifest.unit === "string" && (manifest.unit === "kg" || manifest.unit === "lb")){
        result_unit = manifest.unit;
    }
    else result_unit = "Invalid";

    // 5. checking hazmat
    let result_hazmat;
    if(!manifest.hasOwnProperty("hazmat")){
        result_hazmat = "Missing";
    }
    else if(typeof manifest.hazmat === "boolean"){
        result_hazmat = manifest.hazmat;
    }
    else result_hazmat = "Invalid";

    let objToReturn = {
        containerId: result_containerId,
        destination: result_destination,
        weight: result_weight,
        unit: result_unit,
        hazmat: result_hazmat
    };
    
    //console.log("log1");
    //console.log(result_containerId);
    //console.log("log1a");
    //console.log(result_containerId!="Invalid");
    //console.log("log1b");
    //console.log(result_containerId!="Missing");    

    if(result_containerId!=="Invalid" && result_containerId!=="Missing"){
        //console.log("deletingPar1");
        delete objToReturn.containerId;
    }
    if(result_destination!=="Invalid" && result_destination!=="Missing"){
        //console.log("deletingPar2");
        delete objToReturn.destination;
    }
    if(result_weight!=="Invalid" && result_weight!=="Missing"){
        //console.log("deletingPar3");
        delete objToReturn.weight;
    }
    if(result_unit!=="Invalid" && result_unit!=="Missing"){
        //console.log("deletingPar4");
        delete objToReturn.unit;
    }
    if(result_hazmat!=="Invalid" && result_hazmat!=="Missing"){
        //console.log("deletingPar5");
        delete objToReturn.hazmat;
    }

    return objToReturn;
}

// Processes manifests and logs result to console
function processManifest(manifest){
    let emptyObj = {};
    let validateManifestOutput = validateManifest(manifest);
    if(Object.keys(validateManifestOutput).length===0){
        let normalizedManifest = normalizeUnits(manifest);
        console.log(`Validation success: ${manifest.containerId}`);
        console.log(`Total weight: ${normalizedManifest.weight} kg`);                
    }
    else{
        console.log(`Validation error: ${manifest.containerId}`)
        console.log(validateManifestOutput);
    }
}