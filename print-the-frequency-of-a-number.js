

//ek number kitni bar ek array me aya ahi uniquely vo vount krn ahia
map- key value pair  or   element-frequency pair


purani frequency laane ke lie = map.get()
check krne ke lie  = map.has()

let arr =[10,1,2,5,6,6,7,10,2,3,4,5,7,7]

let map = new Map()
for(let i = 0; i < arr.length;i++){
  if(map.has(arr[i])){
    map.set(arr[i],map.get(arr[i])+1)
  }
  else{
    map.set(arr[i],1)
  }
}


//SHORTCUT METHOD 1

map.set(arr[i],(map.get(arr[i]),0)+1)

//SHORTCUT METHOD 2

map.set(arr[i],(map.get(arr[i])|| 0)+1)  //agar i pehle se hai, to get se uski frequency laao and +1 krke return kro,, agar i pehle se nhi hai to 0 lo and usme +1 kro

OUTPUT => 
  
Map(8) {
  10 => 2,
  1 => 1,
  2 => 2,
  5 => 2,
  6 => 2,
  7 => 3,
  3 => 1,
  4 => 1
}
