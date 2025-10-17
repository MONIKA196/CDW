import fs from "fs";

console.log("Sync: Starting sync...");

try {
  fs.writeFileSync('example-write.txt', 'Hello I am Monika!');
  console.log("Sync: Write Finished!");
} catch (err) {
  console.error("Error:", err);
}

console.log("Sync: this line");    //make code sync with example-write,.txt file 
