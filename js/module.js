(function () {
  var el = document.querySelector('.m-image-animated');
  if (!el) return;

  var img1 = el.querySelector('.m-image-animated__img--1');
  var img2 = el.querySelector('.m-image-animated__img--2');
  var img3 = el.querySelector('.m-image-animated__img--3');
  var block = el.querySelector('.m-image-animated__block');

  if (!img1 || !img2 || !img3 || !block) return;

  function makeHandler(linked) {
    return function (entries) {
      entries.forEach(function (entry) {
        var on = entry.isIntersecting;
        entry.target.classList.toggle('is-observed', on);
        linked.classList.toggle('is-observed', on);
      });
    };
  }

  var observer1 = new IntersectionObserver(makeHandler(img2), {
    rootMargin: '500px 0px -500px 0px'
  });

  var observer2 = new IntersectionObserver(makeHandler(img2), {
    rootMargin: '-600px 0px 500px 0px'
  });

  observer1.observe(img1);
  observer1.observe(block);
  observer2.observe(block);
  observer2.observe(img3);
}());
