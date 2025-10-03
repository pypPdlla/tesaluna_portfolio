const testimonials = [
  { text: "Piolo's creativity always brings fresh ideas to the table!", author: "Mark" },
  { text: "He’s always experimenting with cool new designs.", author: "Jessa" },
  { text: "A passionate coder and a great teammate!", author: "Ryan" }
];

let index = 0;
const box = document.getElementById("testimonial-box");

setInterval(() => {
  index = (index + 1) % testimonials.length;
  box.innerHTML = `<p>"${testimonials[index].text}"</p><span>- ${testimonials[index].author}</span>`;
}, 4000);
