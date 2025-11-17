// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
//test
console.log(reverseString("javascript")); 



// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function isPalindrome(str) {
    for (let i = 0; i < str.length / 2; i++) {
        if (str[i] !== str[str.length - 1 - i]) {
            return false;
        }
    }
    return true;
}

// Test
console.log(isPalindrome("madam")); 
console.log(isPalindrome("hello")); 


// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Test
console.log(findMax([1, 5, 3, 9, 2])); 


// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Test
console.log(factorial(5)); 


// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// Test
console.log(isPrime(7)); 
console.log(isPrime(10)); 



// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
    let unique = [];
    for (let i = 0; i < arr.length; i++) {
        let isDuplicate = false;
        for (let j = 0; j < unique.length; j++) {
            if (arr[i] === unique[j]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            unique.push(arr[i]);
        }
    }
    return unique;
}

// Test
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); 


// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function findMissingNumber(arr) {
    let n = 100;
    let totalSum = n * (n + 1) / 2;
    let arrSum = 0;
    for (let i = 0; i < arr.length; i++) {
        arrSum += arr[i];
    }
    return totalSum - arrSum;
}

// Test
let testArr = [];
for (let i = 1; i <= 100; i++) {
    if (i !== 55) testArr.push(i);
}
console.log(findMissingNumber(testArr)); 


// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

function capitalizeWords(sentence) {
    let words = [];
    let word = '';
    for (let i = 0; i < sentence.length; i++) {
        if (sentence[i] === ' ') {
            if (word.length > 0) {
                words.push(word.charAt(0).toUpperCase() + word.slice(1));
                word = '';
            }
        } else {
            word += sentence[i];
        }
    }
    if (word.length > 0) {
        words.push(word.charAt(0).toUpperCase() + word.slice(1));
    }
    return words.join(' ');
}

// Test
console.log(capitalizeWords("hello world from javascript")); 

// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function isAnagram(str1, str2) {
    if (str1.length !== str2.length) return false;
    let count1 = {};
    let count2 = {};
    for (let i = 0; i < str1.length; i++) {
        count1[str1[i]] = (count1[str1[i]] || 0) + 1;
        count2[str2[i]] = (count2[str2[i]] || 0) + 1;
    }
    for (let key in count1) {
        if (count1[key] !== count2[key]) return false;
    }
    return true;
}

// Test
console.log(isAnagram("listen", "silent")); 
console.log(isAnagram("hello", "world")); 



// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

function chunkArray(arr, size) {
    let result = [];
    for (let i = 0; i < arr.length; i += size) {
        let chunk = [];
        for (let j = i; j < i + size && j < arr.length; j++) {
            chunk.push(arr[j]);
        }
        result.push(chunk);
    }
    return result;
}

// Test
console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3)); 




// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function findPair(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [arr[i], arr[j]];
            }
        }
    }
    return null;
}

// Test
console.log(findPair([10, 5, 2, 7, 8, 3], 10)); 
console.log(findPair([1, 2, 3, 4], 7));       
console.log(findPair([1, 2, 3], 10));         
console.log(findPair([2, 8], 10));          


// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotateLeft(arr, n) {
    for (let k = 0; k < n; k++) {
        let first = arr[0];
        for (let i = 0; i < arr.length - 1; i++) {
            arr[i] = arr[i + 1];
        }
        arr[arr.length - 1] = first;
    }
    return arr;
}

// Test
console.log(rotateLeft([1, 2, 3, 4, 5], 2));



// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function rotateLeft(arr, n) {
    for (let k = 0; k < n; k++) {
        let first = arr[0];
        for (let i = 0; i < arr.length - 1; i++) {
            arr[i] = arr[i + 1];
        }
        arr[arr.length - 1] = first;
    }
    return arr;
}

// Test
console.log(rotateLeft([1, 2, 3, 4, 5], 2));


// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

function countFrequency(str) {
    let freq = {};
    for (let i = 0; i < str.length; i++) {
        if (freq[str[i]]) {
            freq[str[i]]++;
        } else {
            freq[str[i]] = 1;
        }
    }
    return freq;
}

// Test
console.log(countFrequency("hello")); 


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flatten(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            for (let j = 0; j < arr[i].length; j++) {
                if (Array.isArray(arr[i][j])) {
                    for (let k = 0; k < arr[i][j].length; k++) {
                        result.push(arr[i][j][k]);
                    }
                } else {
                    result.push(arr[i][j]);
                }
            }
        } else {
            result.push(arr[i]);
        }
    }
    return result;
}

// Test
console.log(flatten([1, [2, 3], [4, [5, 6]]])); 


// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function findLongestWord(sentence) {
    let words = [];
    let word = '';
    for (let i = 0; i < sentence.length; i++) {
        if (sentence[i] === ' ') {
            if (word.length > 0) {
                words.push(word);
                word = '';
            }
        } else {
            word += sentence[i];
        }
    }
    if (word.length > 0) words.push(word);
    
    let longest = words[0];
    for (let i = 1; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}

// Test
console.log(findLongestWord("The quick brown fox jumped over the lazy dog")); 



// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequent(arr) {
    let freq = {};
    for (let i = 0; i < arr.length; i++) {
        if (freq[arr[i]]) {
            freq[arr[i]]++;
        } else {
            freq[arr[i]] = 1;
        }
    }
    let most = arr[0];
    let maxCount = 0;
    for (let key in freq) {
        if (freq[key] > maxCount) {
            maxCount = freq[key];
            most = key;
        }
    }
    return most;
}

// Test
console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2])); 
console.log(mostFrequent(['a', 'b', 'c', 'a', 'b', 'a'])); 


// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortByAge(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j].age > arr[j + 1].age) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

// Test
console.log(sortByAge([
    { name: "Alice", age: 30 }, 
    { name: "Bob", age: 25 },
     { name: "Charlie", age: 35 }
    ])); 



// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

function firstNonRepeating(str) {
    let freq = {};
    for (let i = 0; i < str.length; i++) {
        if (freq[str[i]]) {
            freq[str[i]]++;
        } else {
            freq[str[i]] = 1;
        }
    }
    for (let i = 0; i < str.length; i++) {
        if (freq[str[i]] === 1) {
            return str[i];
        }
    }
    return null;
}

// Test
console.log(firstNonRepeating("swiss")); 
console.log(firstNonRepeating("aabbcc")); 



// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDifference(arr1, arr2) {
    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        let found = false;
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            let alreadyIn = false;
            for (let k = 0; k < result.length; k++) {
                if (result[k] === arr1[i]) {
                    alreadyIn = true;
                    break;
                }
            }
            if (!alreadyIn) result.push(arr1[i]);
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        let found = false;
        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            let alreadyIn = false;
            for (let k = 0; k < result.length; k++) {
                if (result[k] === arr2[i]) {
                    alreadyIn = true;
                    break;
                }
            }
            if (!alreadyIn) result.push(arr2[i]);
        }
    }
    return result;
}

// Test
console.log(symmetricDifference([1, 2, 3], [3, 4, 5])); 