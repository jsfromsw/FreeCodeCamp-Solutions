
/*
FreeCodeCamp / Javascript Certification / Loops
Lab: Build a Smart Pantry Restocker
COMPLETED
*/

// Example pantry initial status
const pantry = [
  { sku: "A10", name: "Tomatoes", qty: 4, expires: "2027-01-01", zone: "fridge" },
  { sku: "D43", name: "Pineapples", qty: 2, expires: "2020-01-01", zone: "general" }
];

// Example food shipments as raw data
const rawData = [
  "A10|Tomatoes|5|2027-01-01",
  "B21|Bananas|10|2027-01-01",
  "C32|Eggs|3|2027-01-01|fridge",
  "C32|Eggs|3|2027-01-01",
  "D43|Pineapples|0|2027-01-01",
  "E54|Peppers|-1|2027-01-01|fridge"
];

/*
Parses a food shipment raw data array with strings like 
"E54|Peppers|-1|2027-01-01|fridge" into an array of objects with properties
sku (non-duplicate), name, qty, expiry (all 4 mandatory) and zone (optional).
*/
function parseShipment(rawData){
    const arr = [];
    let objIndex = 0;
    for(let i = 0; i < rawData.length; i++){
        const rawDataLineStr = rawData[i];
        const rawDataLineArr = rawDataLineStr.split("|");

        const obj = {
            sku : rawDataLineArr[0],
            name : rawDataLineArr[1],
            qty : Number(rawDataLineArr[2]),
            expires : rawDataLineArr[3],
            zone: (rawDataLineArr.length === 5 ? rawDataLineArr[4] : "general")
        }

        let skuDuplicate = false;
        for(let j = 0; j < objIndex; j++){
            if(arr[j].sku === obj.sku){
                skuDuplicate = true;
                break;
            }
        }
        if(!skuDuplicate){
            arr.push(obj);
            objIndex++;
        }
    }
    return arr;
}

/*
Provides direction on actions "discard", "restock" or "donate"
based on provided pantry and parsed shipment of items.
*/
function planRestock(pantry, shipment){

    const responseList = [];

    for(let i = 0; i < shipment.length; i++){

        // Option A: quantity zero
        if(shipment[i].qty <= 0){
            responseList.push({
                type: "discard",
                item: shipment[i]
            });
            continue;
        }

        // Option B: sku already in pantry
        let foundExistingSku = false;
        for(let j = 0; j < pantry.length && !foundExistingSku; j++){
            if(pantry[j].sku === shipment[i].sku){
                responseList.push({
                    type: "restock",
                    item: shipment[i]
                });
                foundExistingSku = true;
                break;                
            }
        }
        if(foundExistingSku) continue;

        // Option C: all remaining options
        responseList.push({
            type: "donate",
            item: shipment[i]
        });        

    }
    return responseList;
}

/*
Groups actions (restock, donate or discard per item)
by zones (e.g. fridge, general)
*/
function groupByZone(actions){
    const zones = [];
    
    for(let i = 0; i < actions.length; i++){
        let zone = actions[i].item["zone"];
        if(zones.includes(zone)) continue;
        else zones.push(zone);
    }

    const zoneObj = {};
    for(let i = 0; i < zones.length; i++){
        let zone = zones[i];
        zoneObj[zone] = [];
        for(let j = 0; j < actions.length; j++){
            if(actions[j].item["zone"] === zone){
                zoneObj[zone].push(actions[j]);
            }
        }
    }
    return zoneObj;
}

// Returns a deep copy of pantry
function clonePantry(pantry){
    return structuredClone(pantry);
}

// Let the functions work together & log the result
let parsedData = parseShipment(rawData);
let actions = planRestock(pantry, parsedData);
let groupedActions = groupByZone(actions);
console.log(groupedActions);