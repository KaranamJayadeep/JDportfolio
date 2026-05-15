
const containerE = document.querySelector(".container");
const audio=new Audio('asserta/JD.mp3');
const audio1=new Audio('asserta/giggity.mp3');
const audio2=new Audio('asserta/alright.mp3');

// function wakesounds(){
//     const prfile=document.querySelector(".propic");
//     prfile.addEventListener('mouseover',()=>{
//         audio.play();
//     })
//     prfile.addEventListener('mouseout',()=>{
//         audio.pause();
//         audio.currentTime=0;
//     })
    
//     let cards = document.querySelectorAll('.card');
    
//     cards.forEach((card) =>{
//         let btn = card.querySelector('button');
//         card.addEventListener('mouseover', () => {
//             audio1.play();
//             // btn.style.display='block';
//         });
//         card.addEventListener('mouseout', () => {
//             audio1.pause();
//             audio1.currentTime=0;
//             // btn.style.display='none';
//         });
//     });

//     let contp = document.querySelectorAll('.contp');
    
//     contp.forEach((cont) =>{
//         let btn = cont.querySelector('button');
//         cont.addEventListener('mouseover', () => {
//             audio2.play();
//             // btn.style.display='block';
//         });
//         cont.addEventListener('mouseout', () => {
//             audio2.pause();
//             audio2.currentTime=0;
//             // btn.style.display='none';
//         });
//     });
// }
// let cards = document.querySelectorAll('.card');

// cards.forEach((card) =>{
//     let btn = card.querySelector('button');
//     card.addEventListener('mouseover', () => {
//         // audio1.play();
//         btn.style.display='block';
//     });
//     card.addEventListener('mouseout', () => {
//         // audio1.pause();
//         audio1.currentTime=0;
//         btn.style.display='none';
//     });
// });

// document.addEventListener('click', () => {
//     wakesounds();
//     document.getElementById('clickme').remove();
// }, { once: true });

const names = ["HTML", "CSS","JAVASCRIPT","Blender 3D"];       
let nameid = 0;
let letterid = 0;
movename()
function movename() {
    letterid++;
    containerE.innerHTML = `<h1>${names[nameid].slice(0, letterid)}</h1>`;
    if (letterid === names[nameid].length) {
        nameid++;
        letterid = 0;
    }
    if (nameid === names.length) {
        nameid = 0;
    }
    setTimeout(movename, 300);
}


