class HashTable{
    constructor(){
        this.Bucket=new Array(16); //!! create empty 16 bucket or array index[0] index[1] .. index[15]
    }
   hash(key) {
    const keyString = String(key); //! this convert any type of data to string
    let hashCode = 0;
    const primeNumber = 31; //? for more efficient mul with prime odd number
    for (let i = 0; i < Math.min(keyString.length, 100); i++) { //TODO for more hash efficient use Math.min to select min number
        hashCode = (primeNumber * hashCode + keyString.charCodeAt(i)) % 2**32;
    }
    //TODO Mix bits for better distribution (Avalanche effect)
    hashCode = ((hashCode >>> 16) ^ hashCode) * 0x45d9f3b;
    hashCode = ((hashCode >>> 16) ^ hashCode) * 0x45d9f3b;
    hashCode = (hashCode >>> 16) ^ hashCode;
    return Math.abs(hashCode) % this.Bucket.length;
    }
    set(key, value) {
    const index = this.hash(key);
    //?this use if none Bucket generate one
    if (!this.Bucket[index]) {
        this.Bucket[index] = [];
    }
    //*this can make us to store multiple value on same key
    for (let i = 0; i < this.Bucket[index].length; i++) {
        if (this.Bucket[index][i].key === key) {
            this.Bucket[index][i].value = value; 
            return; // Exit early
        }
    }
    //!this use to push value and key to array bucket    
    this.Bucket[index].push({key, value});
}
    get(key) {
    const index = this.hash(key);
    
    if (!this.Bucket[index]) {
        return undefined;  // Nothing at this index
    }
    // Search through the array at this index
    for (let item of this.Bucket[index]) {
        if (item.key === key) {
            return item.value;
        }
    }
    return undefined;  // Key not found
}
}
const Hash = new HashTable();

// String keys (original)
Hash.set('apple', 'red');
Hash.set('banana', 'yellow');

// Number keys
Hash.set(123, 'number one');
Hash.set(456, 'number two');
Hash.set(0, 'zero');
Hash.set(-5, 'negative');

// Boolean keys
Hash.set(true, 'yes');
Hash.set(false, 'no');

// Null and undefined
Hash.set(null, 'nothing');
Hash.set(undefined, 'not defined');

// Object keys (will all be "[object Object]")
Hash.set({}, 'empty object');
Hash.set({name: 'John'}, 'person object');

// Array keys
Hash.set([1,2,3], 'array one');
Hash.set([], 'empty array');

// Function keys
Hash.set(function() {}, 'a function');

console.log(Hash.get(123));         // Should print 'number one'
console.log(Hash.get(true));        // Should print 'yes'
console.log(Hash.get(null));        // Should print 'nothing'
console.log(Hash.get([1,2,3]));     // Might not work as expected!



// Test 1: Numbers
console.log("=== Testing Numbers ===");
Hash.set(42, 'answer to life');
Hash.set(0, 'zero');
Hash.set(-10, 'negative ten');
Hash.set(3.14, 'pi');

console.log(Hash.get(42));    // 'answer to life'
console.log(Hash.get(0));     // 'zero'
console.log(Hash.get(-10));   // 'negative ten'
console.log(Hash.get(3.14));  // 'pi'
console.log(Hash.get(999));   // undefined

// Test 2: Update existing
Hash.set(42, 'updated answer');
console.log(Hash.get(42));    // 'updated answer' (not original!)

// Test 3: Mixed with strings
console.log("\n=== Mixed Keys ===");
Hash.set('100', 'string one hundred');
Hash.set(100, 'number one hundred');

console.log(Hash.get('100'));  // 'string one hundred'
console.log(Hash.get(100));    // 'number one hundred'
// Different! Because String('100') ≠ String(100)?

// Actually check what happens:
console.log(String('100'));  // "100"
console.log(String(100));    // "100"
// Oh no! They become the same string! Collision!
