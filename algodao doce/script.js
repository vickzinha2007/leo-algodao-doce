// Coloque seu número de WhatsApp (DDI 55 + DDD + número)
// Exemplo: 55 11 912345678
const PHONE = "5599999999999"; // <-- Troque pelo seu
const MSG = encodeURIComponent("Olá! Quero um orçamento com a Leo Algodão Doce.");
const waLink = `https://api.whatsapp.com/send?phone=${PHONE}&text=${MSG}`;

// Aplica o link em todos os botões de WhatsApp
["waTop","waHero","waMiddle","waBottom","waFloat"].forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.href = waLink;
});

// Ano atual no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href && href.startsWith('#') && href.length > 1){
      const target = document.querySelector(href);
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
    }
  });
});
