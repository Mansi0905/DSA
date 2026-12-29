//USING ARRAY_SORTING  => gives O(N log N)  so we not use
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    nums.sort((a, b) => a - b)
    let longest = 0 ;
    let count = 1;
    

   for(let i = 1; i<nums.length;i++) {
        if(nums[i]==nums[i-1]) {continue;}
    else if(nums[i] == nums[i-1]+1) count++;
    else{
        longest = Math.max(longest,count)
        count = 1
         }
    }
    return count;
};
