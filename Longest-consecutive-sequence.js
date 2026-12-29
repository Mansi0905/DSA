//USING ARRAY_SORTING  => gives O(N log N)  so we not use

var longestConsecutive = function(nums) {
    nums.sort((a, b) => a - b)     // sorting vala part hai ye
    let longest = 0 ;
    let count = 1;
    

   for(let i = 1; i<nums.length;i++) {        // ye checking vala part hai
        if(nums[i]==nums[i-1]) {continue;}
    else if(nums[i] == nums[i-1]+1) count++;
    else{
        longest = Math.max(longest,count)
        count = 1
         }
    }
    return count;
};


//USING SET ==> taki duplicate values automatically hat jaye and humari complexity O(N) aaye

var longestConsecutive = function(nums) {
    let set = new Set();

    for(let i = 0; i < nums.length; i ++){
        set.add(nums[i]);
    }

    let longest = 0;

    for(let a of set){
        if(!set.has(a-1)){   // only begin with sequence start agar sequence ka element hi nhi hai to kyu aage badhe
            let currentNum = a;
            let length =1;

            while(set.has(currentNum +1)){
                currentNum++;
                length++;
            }

            longest= Math.max(longest , length);
        }
    }
    return longest;
};

