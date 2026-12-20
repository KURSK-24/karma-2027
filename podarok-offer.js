'use strict';
window.addPersonalOffer=function(doc){
 const section=doc.createElement('section');section.id='personal-offer';section.className='newp';
 section.innerHTML='<div class="kick">ЛИЧНО С ОКСАНОЙ</div><h2 style="font-size:30pt">Ваш полный прогноз<br>на 2027 год</h2><div class="gl"></div>'+
 '<p>Вы познакомились с прогнозом по одной сфере. Если хотите посмотреть весь год и обсудить свои вопросы, приглашаю на мой личный разбор.</p>'+
 '<ul class="st"><li>Все семь сфер: деньги, работа, отношения, семья и жильё, дети, здоровье, поездки и обучение.</li><li>Общая картина года по соляру и периоды по транзитам: когда действовать, а когда подстраховаться.</li><li>Компенсаторика: рекомендации, которые помогают проживать напряжённые периоды спокойнее.</li></ul>'+
 '<p>Я лично разбираю вашу карту и записываю голосовые пояснения на 40–60 минут: связываю сферы между собой и объясняю, что делать именно в вашей ситуации. Вы получаете PDF на весь год, запись и возможность задать вопросы по разбору в переписке.</p>'+
 '<p><b>Личный прогноз · 7 990 ₽</b></p><p><a href="https://t.me/Karma_Task2027_bot?start=dl-17951754248c491faf315e" style="color:#f1d5b4;text-decoration:underline">Заказать личный прогноз у Оксаны →</a></p>'+
 '<p>Прогноз можно подарить родным и близким к Новому году. Для подарочного разбора нужны данные рождения получателя. Об оформлении подарка напишите мне: <a href="https://t.me/okssmi" style="color:#f1d5b4">@okssmi</a>.</p>';
 section.style.cssText='font-size:12.5pt;line-height:1.4';
 doc.getElementById('res').appendChild(section);
 doc.querySelectorAll('.pn').forEach(x=>{if(x.textContent.trim()==='··')x.remove()});
};
