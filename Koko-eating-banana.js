 (LeetCode 875) that asks for the minimum integer eating speed 
k such that a character can consume all banana piles within 
h hours.  The problem is typically solved using binary search on the answer, leveraging the monotonic property that if a speed 
k is sufficient, any speed greater than 
k is also sufficient.


 var isvalid = function(pile,speed,h){
 let totalhour=0;
 for(let i =0 ; i< pile.length;i++){
  if(pile [i] % speed == 0)
   totalhour += pile[i]/speed;
  else totalhour += Math.ceil(pilr[i]/speed);

 if(totalhour > h) return false;
 }
 return true;
}
var minEatingspeed = function(arr,h){
 let first = 1;
 let last = 0;
 let ans = -1;

 for(let i = 0; i<arr.length ; i++){
  last = Math.max(arr[i] ,last)
 }

 while(first<=last){
  let mid = Math.floor((first+last)/2)
  if(isValid(arr,mid,h)){
   ans= mid;
   last = mid-1;
  }else first = mid+1;
 }
 return ans;
}
