/*
FreeCodeCamp / Javascript Certification / Objects
Lab: Build a Record Collection
COMPLETED
*/

// Example record collection object
const recordCollection = {
  2548: {
    albumTitle: 'Slippery When Wet',
    artist: 'Bon Jovi',
    tracks: ['Let It Rock', 'You Give Love a Bad Name']
  },
  2468: {
    albumTitle: '1999',
    artist: 'Prince',
    tracks: ['1999', 'Little Red Corvette']
  },
  1245: {
    artist: 'Robert Palmer',
    tracks: []
  },
  5439: {
    albumTitle: 'ABBA Gold'
  }
};

// Update record collection based on track ID, property, value
function updateRecords(records, id, prop, value){
  if(value === ""){
    delete records[id][prop];
    return records;
  }
  if(prop !== "tracks"){
    records[id][prop] = value;
    return records;
  }
  else{
    // prop is tracks
    if(!Object.hasOwn(records[id],prop)){
      records[id][prop] = [];
    }
    records[id][prop].push(value);   
  }
  return records;
}


