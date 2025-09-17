document.addEventListener("DOMContentLoaded", function() {
    const sections = document.querySelectorAll("section");
    const footer = document.querySelector(".footer");
    const topBtn = document.querySelector(".tbtn");
    let current = 0;
    let isScrolling = false;

    // Top 버튼 클릭
    topBtn.addEventListener("click", function(e) {
        e.preventDefault();
        if(isScrolling) return;

        current = 0;
        scrollToSection(current);
    });

    // 휠 이벤트
    window.addEventListener("wheel", function(e) {
        if(isScrolling) { e.preventDefault(); return; }

        if(e.deltaY > 0) current++;
        else current--;

        // 인덱스 범위 제한
        current = Math.max(0, Math.min(current, sections.length));

        scrollToSection(current);
        e.preventDefault();
    }, { passive: false });

    // 섹션 이동 함수
    function scrollToSection(index) {
        isScrolling = true;

        if(index < sections.length){
            footer.classList.remove('show');
            sections[index].scrollIntoView({ behavior:'smooth' });
        } else {
            footer.classList.add('show');
            footer.scrollIntoView({ behavior:'smooth' });
        }

        setTimeout(() => { isScrolling = false; }, 700);
    }

    scrollToSection(0);

    // footer 
    const fBtn = document.querySelector(".f_fm_a");
    const fCont = document.querySelector(".f_fm");
    fBtn.addEventListener("click", function(e){
        fCont.classList.toggle("on");
    });
});

//cont2 탭
document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".tab_bx .tab");
  const contents = document.querySelectorAll(".mbs_bx .main_bs");
  const nextBtn = document.querySelector(".next_bx");
  let currentIndex = 0;

  function showTab(index) {
    tabs.forEach(t => t.classList.remove("on"));
    contents.forEach((c, i) => {
      if(i === index){
        c.classList.add("active");
      } else {
        c.classList.remove("active");
      }
    });

    tabs[index].classList.add("on");
    currentIndex = index;
  }

  // 탭 클릭
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => showTab(index));
  });

  // 버튼 클릭
  nextBtn.addEventListener("click", () => {
    let nextIndex = (currentIndex + 1) % tabs.length;
    showTab(nextIndex);
  });

  showTab(0);
});



  //cont3 알림창
  var swiper = new Swiper(".notal_bx", {
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 1,
            spaceBetween: 50,
          },
        },
    });


