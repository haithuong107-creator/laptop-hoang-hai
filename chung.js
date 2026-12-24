// Dùng chung cho mọi trang. Khoá dưới đây là khoá công khai, để trong mã trang được: quyền sửa do máy chủ kiểm.
const SB_URL='https://vgxcvazjyfmgqkanohbb.supabase.co', SB_KEY='sb_publishable_-vulOomSD8kAw4-OZ5s8kg_OGRZz3ei';
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const bo=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const ngay=t=>new Date(t).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'Asia/Ho_Chi_Minh'});
const anhUrl=u=>/^(https:\/\/|blob:|anh\/)/.test(u)?esc(u):'';
const cauHinh=m=>[m.chip,m.ram&&'RAM '+m.ram+'GB',m.o_cung&&'SSD '+m.o_cung+'GB',m.man&&('màn '+m.man+' inch '+(m.do_phan_giai||'')).trim(),m.card&&'card rời '+m.card].filter(Boolean).join(', ');
const lay=async(bang,q)=>{const r=await fetch(SB_URL+'/rest/v1/'+bang+'?'+q,{headers:{apikey:SB_KEY},signal:AbortSignal.timeout(8000)});if(!r.ok)throw new Error(r.status);return r.json()};
const SACH={ALLOWED_TAGS:['p','br','b','strong','i','em','u','h2','h3','ul','ol','li','a','img','blockquote'],ALLOWED_ATTR:['href','src','alt'],ALLOWED_URI_REGEXP:/^(https?:|tel:|mailto:|blob:|anh\/)/i};
const theBai=b=>`<a href="bai-viet.html?b=${encodeURIComponent(b.slug)}">${b.anh_bia?`<img src="${anhUrl(b.anh_bia)}" alt="" loading="lazy">`:''}<time>${ngay(b.dang_luc)}</time><h3>${esc(b.tieu_de)}</h3><p>${esc(b.tom_tat)}</p></a>`;
// Hình minh hoạ cho máy chưa có ảnh
const voLaptop=m=>{const l=/^Lenovo/i.test(m.hang||m.ten),hp=/^HP/i.test(m.hang||m.ten),gap=/2 trong 1/.test(m.ten),k=.8+((m.man||14)-12.5)*.07,[a,b,c]=l?['#2b2d33','#1b1c20','#3c3f47']:hp?['#c9ced6','#a9afb9','#eef0f3']:['#565c66','#3e434b','#747b87'],id='g'+a.slice(1);
return `<svg viewBox="0 0 240 160" role="img" aria-label="Hình minh hoạ ${esc(m.ten)}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fa8ff"/><stop offset="1" stop-color="#0a2f86"/></linearGradient></defs><ellipse cx="120" cy="136" rx="${98*k}" ry="7" fill="#00000026"/><g transform="translate(120 132) scale(${k}) translate(-120 -132)">`+
(gap?`<path d="M62 132 88 40h80l26 92z" fill="${b}"/><path d="M48 132 76 34h92l-28 98z" fill="${a}"/><path d="M57 125 82 41h77l-24 84z" fill="url(#${id})"/><path d="M82 41h38L78 125H57z" fill="#fff" opacity=".16"/>`
:`<rect x="50" y="18" width="140" height="90" rx="5" fill="${a}"/><rect x="55" y="23" width="130" height="78" rx="2" fill="url(#${id})"/><path d="M55 23h62L74 101H55z" fill="#fff" opacity=".16"/><path d="M50 108h140l22 24H28z" fill="${c}"/><path d="M60 111h120l9 10H51z" fill="${b}"/><path d="M57 116h126M88 111l-4 10M120 111v10M152 111l4 10" stroke="${c}" stroke-width="1"/><path d="M102 124h36l2 6h-40z" fill="${b}"/><path d="M28 132h184v2q0 3-4 3H32q-4 0-4-3z" fill="${b}"/>${l?'<circle cx="120" cy="116" r="2.2" fill="#e0262b"/>':''}`)+'</g></svg><figcaption>Hình minh hoạ</figcaption>'};
