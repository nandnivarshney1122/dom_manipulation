// // selection of element
// var h1=document.querySelector("h1")
// // console.log(h1)
// // changing element
// h1.innerHTML='fudhfvnk ';
// h1.style.color="blue"
// h1.style.backgroundColor='yellow'
// h1.addEventListener('click',function(){
//     console.log('hey guysss');
//     //event->something which happening
// //listner->to be listen

// })

// var h2=document.querySelector('h2')

// h2.addEventListener('click',function(){
// h2.innerHTML='apon'
// h2.style.color='red'
// h2.style.backgroundColor='yellow'
// })
// // var box=document.querySelector('#box')
// var box=document.getElementById('box')
// // console.log(box)
// box.innerHTML='changed'


// var h1=document.querySelector('h1')
// console.log(h1)
// h1.innerHTML='hello'

// var h1=document.querySelectorAll('h1')
// console.log('h1')//jitne bhi html h wo sab select ho jayenge
// // h1[0].innerHTML='haaaa'
// // h1[1].innerHTML='laaaa'
// // h1[2].innerHTML='chaaaa'


// h1.innerHTML='haaa'//kuch nahi ho raha isse 

// function changebox(){
//     console.log("function running...")
//     box.innerHTML='changed'
//     box.style.backgroundColor='pink'
// }
    
// var box=document.querySelector('#box')
// box.innerHTML='hh'
// var button=document.querySelector('button')

// button.addEventListener('click',changebox) 

// var btn =document.querySelector('button');
// var h5=document.querySelector('h5');
// var check=0

// btn.addEventListener('click',function(){
// if(check==0){
//     h5.innerHTML='Friends'
// h5.style.color='green'
// btn.innerHTML='remove friends'
// // console.log("clicked")
// check=1
// }
// else{
//     h5.innerHTML='stranger'
// h5.style.color='red'
// btn.innerHTML='add friends'
// // console.log("out")
// check=0
// }

// }) 


//inbuilt method in js
// var a=Math.random()*100
// console.log(a)
// var num=Math.floor(a)
// console.log(num)
// var a=19
// console.log(`hello ${a} bye`)
// console.log("hello", a, "bye")
// console.log("hello"+34+"bfh")

// console.log(`het te ${24} ${34} fnkg`)

// var btn=document.querySelector('button')
// var box=document.querySelector('#box')
// btn.addEventListener('click',function(){
//  var c1=Math.floor(Math.random()*256);
//  var c2=Math.floor(Math.random()*256);
//  var c3=Math.floor(Math.random()*256);
// box.style.backgroundColor='rgb(c1+','+c2+','+c3)'
// })


// let arr=['sarthak','harsh','vedant','akarsh']

// let ans=Math.floor(Math.random()*arr.length)
// console.log(arr[ans])

// let arr=['CSK','RCB','KKR','MI','LSG','PBKS','GT','DC','RR','SRH']
// let num=Math.floor(Math.random()*arr.length)
// console.log(arr[num]);


// let arr=['CSK','RCB','KKR','MI','LSG','PBKS','GT','DC','RR','SRH']

// var btn=document.querySelector('button')
// var h1=document.querySelector('h1')
// btn.addEventListener('click',function(){
// let num=Math.floor(Math.random()*arr.length)
// let winner =arr[num]
// h1.innerHTML=winner
// })

// let arr=[
//     {
//         team:'CSK',
//         primary:'yellow',
//         secondary:'green'
//     },
//     {
//         team:'RCB',
//         primary:'red',
//         secondary:'black'
//     },
//     {
//         team:'MI',
//         primary:'blue',
//         secondary:'gold'
//     },
//     {
//         team:'KKR',
//         primary:'purpule',
//         secondary:'gold'
//     },{
//         team:'SRH',
//         primary:'orange',
//         secondary:'black'
//     }
    

// ]

let btn=document.querySelector("button");
let h1=document.querySelector('h1');
btn.addEventListener('click',function(){
    var num=Math.floor(Math.random()*arr.length)
    var winner=arr[num];
    h1.innerHTML=winner.team
    h1.style.color=winner.primary;
    h1.style.backgroundColor=winner.secondary
})