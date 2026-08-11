// 1. Reverse a String
function reverseString(str) {
    var result = "";

    for (var i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }

    return result;
}

console.log(reverseString("hello"));


// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

console.log(countCharacters("hello"));


// 3. Capitalize Words
function capitalizeWords(sentence) {
    var words = sentence.split(" ");
    var result = "";

    for (var i = 0; i < words.length; i++) {
        result += words[i].charAt(0).toUpperCase() + words[i].slice(1);

        if (i < words.length - 1) {
            result += " ";
        }
    }

    return result;
}

console.log(capitalizeWords("hello world javascript"));


// 4. Find Maximum
function findMaximum(arr) {
    var max = arr[0];

    for (var i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

console.log(findMaximum([1, 5, 3, 9, 2]));


// 5. Find Minimum
function findMinimum(arr) {
    var min = arr[0];

    for (var i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min;
}

console.log(findMinimum([1, 5, 3, 9, 2]));


// 6. Sum of Array
function sumArray(arr) {
    var sum = 0;

    for (var i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}

console.log(sumArray([1, 2, 3, 4, 5]));


// 7. Filter Array
function filterArray(arr, number) {
    var result = [];

    for (var i = 0; i < arr.length; i++) {
        if (arr[i] > number) {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(filterArray([1, 2, 3, 4, 5], 2));


// 8. Factorial
function factorial(n) {
    var result = 1;

    for (var i = 1; i <= n; i++) {
        result = result * i;
    }

    return result;
}

console.log(factorial(5));


// 9. Prime Number Check
function isPrime(n) {
    if (n < 2) {
        return false;
    }

    for (var i = 2; i < n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7));
console.log(isPrime(10));



// 10. Fibonacci Sequence
function fibonacci(n) {
    var sequence = [0, 1];

    for (var i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence;
}

console.log(fibonacci(8));