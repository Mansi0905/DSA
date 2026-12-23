
 class solutions{
   const subarray(Arr,k){
     let map = new Map();
     let sum=0, count=0;

     map.set(sum,0);

     for(let i = 0; i<arr.length; i++){
       sum += arr[i];

       if(map.has(sum-k))
         count += map.get(sum-k)

       map.set(sum,(map.get(sum) || 0) +1 );

     }
     return count;
   }
 }
