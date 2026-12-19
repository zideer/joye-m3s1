import { friends, newFriends, grownups, cloverRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { site } from '../data/site.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ${friend.name}` : friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.appears}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const leafMap = [
  { name: '配速', owner: '于佳宜 · 五班', color: '#A9852D', soft: '#F7F0DC' },
  { name: '做表', owner: '王恒之 · 一班', color: '#567D8C', soft: '#EAF1F3' },
  { name: '速写', owner: '张依菡 · 八班', color: '#9E4A42', soft: '#F7E7E4' },
  { name: '拼抢', owner: '李子默 · 二班', color: '#B0722F', soft: '#F8EEDF' }
];

export const charactersPage = {
  title: '新朋友，老朋友',
  description: '认识初三（5）班的于佳宜、同桌何棠、学习委员秦朗、后桌罗一鸣和文娱委员江小鸥，还有散在隔壁班的四叶草老队员、五岁的弟弟于清华，与《佳宜时光》初中篇的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.school} · ${site.className}</p>
            <h1>门牌换了，配速自己定</h1>
            <p class="characters-hero__subtitle">六个人，还是分在六间教室，只是门牌换成了初三。这个学期，四叶草不抢跑、不掉队，各自按自己的配速跑：恒之排出复习配速表，依菡把六个人画进老槐树的伞底下，子默在模拟考里跑出自己的节奏，程野把宿舍窗台的水每天换好，清和说“修书和做题是一个理”。佳宜也学会了这一课：不抢跑，不掉队，按自己的配速跑。</p>
            <div class="characters-hero__meta">
              <span>${icon('clover')} 秘密集合点：食堂二楼靠窗的第四张桌子</span>
              <span>${icon('user')} 队长：还是轮值</span>
            </div>
            <a class="button button--primary" href="#/stories/2">读《白露》 ${icon('arrowRight')}</a>
            <p class="characters-hero__note">白露的清晨，佳宜开始每天六点二十和何棠绕操场晨跑。第一圈冲得太猛，第二圈就想放弃；何棠说“匀速才是最快的”，两个人用跑一圈数一次呼吸的办法，把步子跑匀了——这是初三的第一段配速。</p>
          </div>
          <div class="characters-hero__collage" aria-label="初三（5）班新朋友五人合影">
            ${friends
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 初三（5）班</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">升上初三，教室里没有陌生人：有人跑得快，有人算得准，有人背得出从秦朝到清朝的每一个年份。</p>
          <p>这学期他们都学会了同一件事：按自己的配速跑。何棠在八百米模拟测里跑出三分零五，还站在旁边给佳宜喊节奏；秦朗在走廊摆摊讲题，讲到嗓子哑；罗一鸣的历史评书在元旦联欢会上报幕，一开口全班都乐；江小鸥唱了一首慢歌，闹哄哄的教室一下子安静下来。原来的四片叶子散在六个班，新的朋友一叶一叶长出来——初中的四叶草，不是凑齐的，是各自跑稳了还能在同一圈遇见。</p>
        </section>

        <section class="profiles" aria-label="初三（5）班新朋友与老队员">
          ${[...friends, ...newFriends].map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在慢慢学着当大人</h2>
            <p>大人不是答案机器。朱老师第一课划一根火柴，说“现象不会撒谎”；韩梅在黑板左上角写下“配速”，又说“看成绩要看线，不要盯点”；爸爸在冬夜修着旧收音机说“机器冬天打不着火，别急着换零件，先把油路通一通”；奶奶在电话里念“寒露到，割晚稻”“立冬补冬，补嘴空”；妈妈在冬至擀面，在冬夜端来一碗银耳羹。</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="clover-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/winter-solstice.webp')}" alt="冬至正午的操场，一个女孩蹲在量影子的卷尺旁，影子缩在脚下短短一截，远处教学楼窗上结着冰花" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 秘密约定</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>初三（5）班</p>
            <h2 id="clover-rules-title">四叶草新约</h2>
            <p class="clover-rules__note">这是四叶草小队最早的约定，一年级写在一张作业纸上。升上初三，他们把它抄进一本新本子，最后添上的那一条写着“各自配速”——纸换了，手印还是五个。</p>
            <ol class="rules-list">
              ${cloverRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/1">读《配速》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="leaf-map-section" aria-labelledby="leaf-map-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>六个班</p>
            <h2 id="leaf-map-title">每片叶子，落在不同的窗台</h2>
            <p>六间教室，一栋楼。课间十分钟，谁跑得快谁就跨两层楼见一面；跑不动的，就在食堂二楼等。程野在四班，清和在六班，一样不算新的“叶子”——他们坐在各自多出来的椅子上，负责告诉我们：北在哪一边，书该借哪一本。</p>
          </div>
          <div class="leaf-map">
            ${leafMap
              .map(
                (leaf) => `<div class="leaf-map__item" style="--leaf-color:${leaf.color};--leaf-soft:${leaf.soft}">
                  ${icon('leaf')}
                  <strong>${leaf.name}</strong>
                  <span>${leaf.owner}</span>
                </div>`
              )
              .join('')}
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事换了年级，配速没有</h2>
            <p>从九月一日门牌换成初三的那一天，一直写到一月二十五日休业式黑板上的“二月”。${site.storyCount} 篇日记都按日期排好了，先从第 1 篇读起吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事书架</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
