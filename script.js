
const pages=document.querySelectorAll('.page');
const music=document.getElementById('music');
const overlay=document.getElementById('overlay');
let current=0,started=false;

overlay.addEventListener('click',()=>{
 overlay.style.display='none';
 started=true;
 playSong();
});

document.addEventListener('click',()=>{
 if(!started) return;
 if(current<pages.length-1){
  pages[current].classList.remove('active');
  current++;
  pages[current].classList.add('active');
  playSong();
 }
});

function playSong(){
 music.src=pages[current].dataset.song;
 music.volume=0.5;
 music.play();
}

function restart(){
 pages[current].classList.remove('active');
 current=0;
 pages[current].classList.add('active');
 playSong();
}
