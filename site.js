(function(){
  // thin line under the header once you scroll
  var head=document.querySelector('.site-head');
  if(head){
    var onScroll=function(){head.classList.toggle('scrolled',window.scrollY>8);};
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  }

  // small image preview that follows the cursor on the project list
  var peek=document.querySelector('.peek');
  if(peek&&window.matchMedia('(hover:hover)').matches){
    var img=peek.querySelector('img');
    document.querySelectorAll('[data-peek]').forEach(function(row){
      row.addEventListener('mouseenter',function(){img.src=row.getAttribute('data-peek');peek.classList.add('on');});
      row.addEventListener('mouseleave',function(){peek.classList.remove('on');});
      row.addEventListener('mousemove',function(e){
        var x=e.clientX+24, y=e.clientY-90;
        if(x+280>window.innerWidth)x=e.clientX-284;
        peek.style.left=x+'px';peek.style.top=Math.max(12,y)+'px';
      });
    });
  }
})();
