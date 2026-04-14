import { Node } from "./node.js";

export function HashMap(loadFactor = 0.75, capacity = 16) {
    let buckets = [];
    buckets.length = capacity;
    let count = 0;

    function hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode = hashCode % capacity;
        }
        return hashCode;
    }

    function checkLoadFactor() {
        let currentLoadFactor = count / capacity;
        return currentLoadFactor > loadFactor;
    }

    function reHash() {
        capacity *= 2;
        let bucketsCopy = buckets;
        buckets = new Array(capacity);
        count = 0;

        for (let i = 0; i < bucketsCopy.length; i++) {
            let current = bucketsCopy[i];
            while (current) {
                set(current.key, current.value);
                current = current.nextNode;
            }
        }
    }

    function set(key, value) {
        let index = hash(key);

        if (buckets[index] === undefined) {
            buckets[index] = Node(key, value);
            count++;
        }

        else {
            let current = buckets[index];

            while (current) {
                if (current.key === key) {
                    current.value = value;
                    return;
                }
                if (!current.nextNode) break;
                current = current.nextNode

            }

            current.nextNode = Node(key, value);
            count++;
        }

        if (checkLoadFactor()) {
            reHash();
        }
    }



    function get(key) {
        let index = hash(key);

        if (buckets[index] === undefined) {
            return null;
        }

        let current = buckets[index];

        while (current !== null) {
            if (current.key === key) {
                return current.value;
            }
            current = current.nextNode

        }
        return null;
    }

    function has(key) {
        let index = hash(key);

        if (buckets[index] === undefined) {
            return false
        }

        let current = buckets[index];

        while (current !== null) {
            if (current.key === key) {
                return true;
            }
            current.nextNode = current;
        }
        return false;
    }

    function remove(key) {
        let index = hash(key);
        let current = buckets[index];
        let previous = null;

        if (buckets[index] === undefined) {
            return false;
        }


        while (current !== null) {
            if (current.key === key) {
                if (previous === null) {
                    buckets[index] = current.nextNode;
                    count--;
                } else {
                    previous.nextNode = current.nextNode;
                    count--;
                }
                return true;
            }

            previous = current;
            current = current.nextNode;
        }

        return false;
    }

    function length() {
        return count;
    }

    function clear() {
        buckets = [];
        count = 0;
    }

    function keys() {
        let keys = [];

        for (let i = 0; i < buckets.length; i++) {
            let current = buckets[i];
            while (current) {
                keys.push(current.key);
                current = current.nextNode;
            }
        }
        return keys;
    }


    function values() {
        let values = [];

        for (let i = 0; i < buckets.length; i++) {
            let current = buckets[i];
            while (current) {
                values.push(current.value);
                current = current.nextNode;
            }
        }
        return values;
    }

    function entries() {
        let pairs = [];

        for (let i = 0; i < buckets.length; i++) {
            let current = buckets[i];
            while (current) {
                let currentPair = current.key + ": " + current.value;
                pairs.push(currentPair);
                current = current.nextNode;
            }
        }
        return pairs;
    }

    return {
        set,
        get,
        has,
        remove,
        length,
        clear,
        keys,
        values,
        entries,
        getBuckets: () => buckets
    };
}













