/* 剧情小手机引擎 v1 —— 与数据区配合使用，请勿改动 */
(function(){
var root=document.getElementById("root");
if(typeof D==="undefined"){if(root)root.textContent="✅ 引擎文件加载成功，当前只是缺少数据区（属正常）";return}
var st=document.createElement("style");st.textContent="*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}\nbody{background:transparent;font-family:-apple-system,BlinkMacSystemFont,\"PingFang SC\",\"Helvetica Neue\",\"Microsoft YaHei\",sans-serif;color:#111}\nbutton{font:inherit;color:inherit;border:0;background:none;cursor:pointer}\n.stage{display:flex;flex-direction:column;align-items:center;padding:12px 8px;gap:12px}\n.phone{position:relative;width:100%;max-width:340px;height:670px;background:#000;border:7px solid #1c1c1e;border-radius:52px;overflow:hidden;box-shadow:0 18px 44px rgba(0,0,0,.35),inset 0 0 0 1px #3a3a3c}\n.wp1{--wp:linear-gradient(160deg,#5b4bd6 0%,#b25fe0 50%,#ff8a6b 100%)}\n.wp2{--wp:linear-gradient(160deg,#0f2a6b 0%,#2f7de1 55%,#8fd3ff 100%)}\n.wp3{--wp:linear-gradient(160deg,#050510 0%,#1b1b3a 55%,#3b2c5c 100%)}\n.wp4{--wp:linear-gradient(160deg,#ff9a9e 0%,#fad0c4 55%,#ffe8d6 100%)}\n.island{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:96px;height:27px;background:#000;border-radius:16px;z-index:80}\n.sbar{position:absolute;top:0;left:0;right:0;height:46px;padding:14px 26px 0;display:flex;justify-content:space-between;font-size:.78rem;font-weight:700;color:#fff;z-index:70;pointer-events:none}\n.phone.lt .sbar{color:#000}\n.bat{display:inline-block;width:23px;height:11px;border:1.5px solid currentColor;border-radius:3.5px;position:relative;vertical-align:-1px;margin-left:4px;padding:1px}\n.bat i{display:block;height:100%;background:currentColor;border-radius:1.5px}\n.home{position:absolute;inset:0;background:var(--wp,#333);color:#fff}\n.hdt{position:absolute;top:54px;left:0;right:0;text-align:center;font-size:.8rem;font-weight:600;text-shadow:0 1px 5px rgba(0,0,0,.25)}\n.wg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px}\n.w{background:rgba(255,255,255,.26);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-radius:20px;padding:11px 13px;text-align:left;font-size:.7rem;height:88px;overflow:hidden;color:#fff}\n.w b{display:block;font-size:1.7rem;font-weight:300;line-height:1.2}.w span{display:block;opacity:.9}\n.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px 4px}\n.ap{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:.62rem;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.35)}\n.ic{position:relative;width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;color:#fff;overflow:visible;box-shadow:0 3px 8px rgba(0,0,0,.28),inset 0 0 0 .5px rgba(255,255,255,.3)}\n.ic::before{content:\"\";position:absolute;inset:0;border-radius:14px;background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,0) 55%);pointer-events:none}\n.ic svg{position:relative}\n.bn{position:absolute;left:10px;right:10px;top:48px;z-index:88;background:rgba(250,250,252,.96);border-radius:18px;padding:10px 12px;display:flex;gap:10px;align-items:center;text-align:left;box-shadow:0 8px 24px rgba(0,0,0,.25);transform:translateY(-140%);transition:transform .3s ease;color:#111}\n.bn.on{transform:none}.bn i{width:30px;height:30px;border-radius:8px;flex-shrink:0}.bn b{display:block;font-size:.82rem}.bn span{display:block;font-size:.78rem;color:#555;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:230px}\n.ca{width:64px;height:64px;border-radius:50%;background:#34c759;color:#fff;font-size:1.3rem;display:none}\n.cg{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;padding:0 10px;font-size:.84rem}.cg b{font-size:.68rem;color:#8e8e93;padding:6px 0;font-weight:600}\n.cd2{padding:5px 0;cursor:pointer}.cd2 span{display:inline-block;width:30px;height:30px;line-height:30px;border-radius:50%}.cd2.t span{background:#ff3b30;color:#fff}.cd2.s span{box-shadow:0 0 0 2px #0a84ff inset}.cd2 i{display:block;width:5px;height:5px;border-radius:50%;background:#ff3b30;margin:0 auto;visibility:hidden}.cd2.h i{visibility:visible}\n.fcr{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid #f0f0f0;font-size:.88rem}\n.bd2{z-index:3;position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#ff3b30;color:#fff;font-size:.7rem;font-weight:700;display:flex;align-items:center;justify-content:center}\n.dock{position:absolute;left:12px;right:12px;bottom:26px;padding:12px 8px;border-radius:30px;background:rgba(255,255,255,.28);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);display:grid;grid-template-columns:repeat(4,1fr);justify-items:center}\n.lock{position:absolute;inset:0;z-index:60;background:var(--wp,#333);color:#fff;text-align:center;padding-top:72px;transition:transform .35s ease}\n.lock.off{transform:translateY(-104%)}\n.l1{font-size:1rem;font-weight:600}.l2{font-size:4.4rem;font-weight:300;line-height:1.1}\n.ntf{position:absolute;left:12px;right:12px;bottom:82px;display:flex;flex-direction:column;gap:8px}\n.nf{display:flex;gap:10px;text-align:left;background:rgba(255,255,255,.6);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-radius:18px;padding:10px 12px;color:#111;width:100%}\n.nfa{width:34px;height:34px;border-radius:9px;flex-shrink:0}.nfm{flex:1;min-width:0}\n.nfh{display:flex;justify-content:space-between;font-size:.72rem;color:#444}.nfh b{color:#111}\n.nft{font-weight:700;font-size:.84rem}.nfb{font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.lh{position:absolute;bottom:34px;left:0;right:0;font-size:.74rem;opacity:.85}\n.app{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column;z-index:40;transform:scale(.9);opacity:0;pointer-events:none;transition:transform .22s ease,opacity .18s ease;border-radius:44px;overflow:hidden}\n.app.on{transform:none;opacity:1;pointer-events:auto}\n.hd{padding:52px 14px 10px;display:flex;align-items:center;flex-shrink:0;position:relative;min-height:88px}\n.hd .bk{font-size:.95rem;color:inherit;z-index:2;white-space:nowrap}\n.hd .tt{position:absolute;left:0;right:0;bottom:12px;text-align:center;font-weight:700;font-size:1rem;pointer-events:none}\n.hd.big{flex-direction:column;align-items:flex-start;justify-content:flex-end;padding-bottom:6px}.hd.big .tt{position:static;text-align:left;font-size:1.9rem;font-weight:800;padding-left:4px}\n.bdy{flex:1;overflow-y:auto;overscroll-behavior:contain;padding-bottom:26px}\n.r{display:flex;gap:12px;align-items:center;width:100%;padding:10px 14px;text-align:left;background:#fff;border-bottom:1px solid #f1f1f1}\n.av{position:relative;width:46px;height:46px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:1.05rem}\n.av .bd2{top:-6px;right:-6px}\n.rm{flex:1;min-width:0}.rn{display:flex;justify-content:space-between;gap:8px;font-size:.95rem;font-weight:600}.rn small{font-weight:400;font-size:.7rem;color:#9a9aa0;flex-shrink:0}\n.rp{font-size:.8rem;color:#8a8a8f;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dot{width:9px;height:9px;border-radius:50%;background:#0a84ff;flex-shrink:0}\n.th{display:flex;flex-direction:column;gap:10px;padding:14px 12px;min-height:100%}\n.ts{align-self:center;font-size:.68rem;color:#999;background:rgba(0,0,0,.06);padding:2px 8px;border-radius:8px}\n.m{display:flex;gap:8px;max-width:86%;align-items:flex-start}.m.me{align-self:flex-end;flex-direction:row-reverse}\n.m .av{width:34px;height:34px;font-size:.8rem}\n.who{font-size:.64rem;color:#999;margin:0 0 2px 2px}.pd{text-align:right;color:#ff9500}\n.bub{padding:9px 12px;font-size:.88rem;line-height:1.45;word-break:break-word}\n.cd{min-width:150px;display:flex;gap:8px;align-items:center;color:#fff}.cd b{font-size:.9rem;display:block}.cd small{font-size:.66rem;opacity:.9}.cd .e{font-size:1.5rem}\n.in{display:flex;gap:8px;padding:8px 10px 26px;background:#f7f7f7;border-top:1px solid #e5e5e5;flex-shrink:0}\n.in input{flex:1;min-width:0;font:inherit;font-size:.88rem;padding:9px 12px;border:1px solid #ddd;border-radius:18px;outline:none;background:#fff}\n.in button{color:#fff;border-radius:16px;padding:0 14px;font-weight:700;font-size:.82rem}\n.tabs{display:flex;border-top:1px solid #e5e5e5;background:#f7f7f7;padding-bottom:22px;flex-shrink:0}\n.tabs button{flex:1;padding:10px 0;font-size:.72rem;color:#8e8e93}.tabs button.on{font-weight:700;color:#0a84ff}\n.num{text-align:center;font-size:1.9rem;min-height:52px;padding:10px;letter-spacing:2px;word-break:break-all}\n.keys{display:grid;grid-template-columns:repeat(3,68px);gap:12px;justify-content:center;padding:4px 0}\n.key{width:68px;height:68px;border-radius:50%;background:#e9e9ee;font-size:1.5rem;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}\n.key small{font-size:.48rem;color:#777;letter-spacing:2px}\n.go{width:68px;height:68px;border-radius:50%;background:#34c759;color:#fff;font-size:1.5rem;margin:10px auto 0;display:flex;align-items:center;justify-content:center}\n.nt{display:block;padding:12px 16px;border-bottom:1px solid #eee;width:100%;text-align:left;background:#fff}\n.nt b{display:block;font-size:.92rem}.nt span{font-size:.76rem;color:#8a8a8f}\n.nbody{padding:8px 18px;font-size:.92rem;line-height:1.7;white-space:pre-wrap}\n.ev{display:block;position:relative;width:100%;text-align:left;background:#fff;border-radius:12px;padding:12px 14px 12px 16px;margin:10px 14px;width:calc(100% - 28px);box-shadow:0 1px 5px rgba(0,0,0,.08);overflow:hidden}\n.ev::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--c,#7c3aed)}\n.ev b{display:block;font-size:.92rem;margin:2px 0}.ev span{font-size:.74rem;color:#64748b}\n.ph3{display:grid;grid-template-columns:repeat(3,1fr);gap:2px}\n.pt{aspect-ratio:1;display:flex;align-items:flex-end;padding:5px;font-size:.6rem;color:#fff;text-align:left;line-height:1.2}\n.fd{display:flex;justify-content:space-between;width:100%;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f1f1;font-size:.92rem}\n.mo{padding:12px 14px;background:#fff;border-bottom:1px solid #eee;display:flex;gap:10px}\n.mo .tx{font-size:.88rem;line-height:1.5;margin:3px 0}.mo small{color:#999;font-size:.7rem}\n.mo .cm{background:#f3f3f3;border-radius:4px;padding:5px 8px;font-size:.76rem;margin-top:6px;line-height:1.6}\n.gp{background:#fff;border-radius:12px;margin:0 14px 12px;padding:12px 14px;font-size:.92rem}.gp small{display:block;color:#8e8e93;font-size:.72rem;margin-bottom:3px}\n.cb{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:.7rem;color:#0a84ff}.cb span{width:50px;height:50px;border-radius:50%;color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.2rem;font-weight:700}\n.sw{width:46px;height:46px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #ccc}\n.si{width:100%;font:inherit;font-size:.88rem;padding:10px 12px;border:1px solid #444;border-radius:10px;background:rgba(255,255,255,.14);color:#fff;outline:none}\n.si2{width:100%;font:inherit;font-size:.88rem;padding:9px;border:1px solid #ddd;border-radius:8px;margin-top:6px;background:#fff;color:#111}\n.sb2{background:#07c160;color:#fff;border-radius:10px;padding:10px 18px;font-weight:700;font-size:.85rem;white-space:nowrap}\n.scn{width:190px;height:190px;border:2px solid #fff;border-radius:16px;position:relative;overflow:hidden}.scn i{position:absolute;left:0;right:0;height:2px;background:#07c160;animation:scn 2s linear infinite}\n@keyframes scn{from{top:0}to{top:100%}}\n.vf{margin:6px 14px;aspect-ratio:1;border-radius:14px;background:var(--wp);position:relative;overflow:hidden;display:flex;align-items:flex-end;padding:10px;color:#fff;font-size:.74rem}\n.fl{z-index:3;position:absolute;inset:0;background:#fff;opacity:0;transition:opacity .15s}\n.shut{width:64px;height:64px;border-radius:50%;background:#fff;border:4px solid #666;box-shadow:0 0 0 3px #fff inset;margin-top:6px}\n.mp{height:190px;margin:4px 14px;border-radius:14px;position:relative;overflow:hidden;background:#e6efe0;background-image:linear-gradient(90deg,#fff 0 3px,transparent 3px),linear-gradient(#fff 0 3px,transparent 3px);background-size:64px 64px}\n.mp .me{position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px;border-radius:50%;background:#0a84ff;border:3px solid #fff;box-shadow:0 0 0 8px rgba(10,132,255,.25)}\n.pin{position:absolute;font-style:normal;font-size:1.2rem}.mc{position:absolute;left:8px;top:6px;font-size:.7rem;background:#fff;padding:2px 8px;border-radius:8px}\n.cv{width:150px;height:150px;border-radius:16px;margin:10px auto 12px;box-shadow:0 8px 20px rgba(0,0,0,.2)}\n.pg{height:4px;background:#e5e5ea;border-radius:2px;margin:14px 24px}.pg i{display:block;height:100%;width:0;background:#e11d48;border-radius:2px}\n.ctl{display:flex;justify-content:center;gap:28px;align-items:center;font-size:1.4rem;margin-bottom:10px}.ctl .big{font-size:1.5rem;width:52px;height:52px;border-radius:50%;background:#111;color:#fff}\n.mb2{background:none;font-size:1.2rem;padding:0 6px}.lk,.cmt{font-size:.7rem;color:#576b95;margin-left:10px}\n.pt{position:relative;overflow:hidden;padding:0;display:block}.pt span{position:absolute;left:0;right:0;bottom:0;padding:14px 5px 4px;background:linear-gradient(transparent,rgba(0,0,0,.6));font-size:.58rem;color:#fff;text-align:left;line-height:1.2}\n.vt{position:relative;z-index:2;text-shadow:0 1px 3px rgba(0,0,0,.7)}.fc{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px;border:1.5px solid #ffd60a;border-radius:4px;z-index:2}\n.chips{display:flex;gap:6px;overflow-x:auto;padding:4px 14px;scrollbar-width:none}.chips button{font-size:.7rem;padding:4px 11px;border-radius:12px;background:rgba(255,255,255,.14);color:#fff;white-space:nowrap}.chips button.on{background:#ffd60a;color:#000}\n.shr{display:flex;justify-content:space-between;align-items:center;padding:4px 26px}.th2{width:48px;height:48px;border-radius:8px;border:1px solid #555;background:#222;overflow:hidden;padding:0}\n.wm{position:absolute;left:10px;bottom:8px;color:#fff;font-size:.7rem;text-shadow:0 1px 3px rgba(0,0,0,.7)}\n.pgs{position:absolute;left:0;right:0;top:80px;bottom:132px;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}\n.pgs::-webkit-scrollbar{display:none}.pgx{min-width:100%;scroll-snap-align:start;padding:0 16px;overflow:hidden}\n.dots{position:absolute;left:0;right:0;bottom:116px;display:flex;justify-content:center;gap:7px}.dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.45)}.dots i.on{background:#fff}\n.bar2{display:flex;justify-content:space-between;align-items:center;padding:10px 14px 26px;background:#fff;border-top:1px solid #eee;font-weight:700;flex-shrink:0}\n.qb{width:26px;height:26px;border-radius:50%;background:#f2f2f7;font-weight:700}\n.empty{padding:50px 20px;text-align:center;color:#aaa;font-size:.85rem}\n.call{position:absolute;inset:0;z-index:90;background:linear-gradient(#3a4a6b,#10141f);color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px}\n.call.on{display:flex}\n.cav{width:92px;height:92px;border-radius:50%;background:#6366f1;display:flex;align-items:center;justify-content:center;font-size:2.2rem;font-weight:700}\n.ce{width:64px;height:64px;border-radius:50%;background:#ff3b30;color:#fff;font-size:1.3rem}\n.hb{position:absolute;left:0;right:0;bottom:0;height:24px;z-index:85;display:flex;align-items:center;justify-content:center;cursor:pointer}\n.hb i{width:110px;height:5px;border-radius:3px;background:#fff;opacity:.9}.phone.lt .hb i{background:#111}\n.toast{position:absolute;left:50%;bottom:90px;transform:translateX(-50%);background:rgba(30,30,30,.85);color:#fff;padding:7px 14px;border-radius:14px;font-size:.76rem;z-index:95;display:none;white-space:nowrap}\n.out{width:100%;max-width:340px;background:#fff;border:1px solid #e5e5ea;border-radius:16px;padding:12px;box-shadow:0 2px 10px rgba(0,0,0,.06)}\n.oh{display:flex;justify-content:space-between;font-size:.84rem;font-weight:700;margin-bottom:8px}.oh span{color:#8e8e93;font-weight:400}\n.out textarea{width:100%;height:92px;font:inherit;font-size:.78rem;line-height:1.5;border:1px solid #e5e5ea;border-radius:10px;padding:8px;resize:none;background:#fafafa;color:#111}\n.ob{display:flex;gap:8px;margin-top:8px}.ob button{flex:1;padding:9px;border-radius:10px;font-size:.84rem;font-weight:700;background:#f2f2f7}.ob #cp{background:#0a84ff;color:#fff}\n.oh2{font-size:.68rem;color:#8e8e93;margin-top:8px;line-height:1.5}\n@media (prefers-reduced-motion:reduce){.app,.lock{transition:none}}\n.island{transition:width .3s ease,height .3s ease;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.68rem;overflow:hidden;white-space:nowrap}.island.ex{width:236px;height:36px}\n.hot{position:absolute;top:0;right:0;width:44%;height:42px;z-index:89}\n.cc{position:absolute;inset:0;z-index:92;background:rgba(20,20,26,.72);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);display:none;padding:64px 18px 0;color:#fff}.cc.on{display:block}\n.cct{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.cct button{background:rgba(255,255,255,.16);border-radius:20px;padding:18px 4px;font-size:.78rem;color:#fff}.cct button.on{background:#fff;color:#111}\n.cc input[type=range]{width:100%;margin-top:10px}\n.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:10px 14px}.kb{height:58px;border-radius:29px;background:#333;color:#fff;font-size:1.3rem}.kb.o{background:#ff9f0a}.kb.g{background:#a5a5a5;color:#000}.kb.z{grid-column:span 2;text-align:left;padding-left:24px}\n.torch{box-shadow:0 0 50px 14px rgba(255,255,200,.75),inset 0 0 0 1px #3a3a3c}\n.tg{display:inline-block;width:44px;height:26px;border-radius:13px;background:#d1d1d6;position:relative;flex-shrink:0}.tg::after{content:\"\";position:absolute;left:2px;top:2px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .2s}.tg.on{background:#34c759}.tg.on::after{left:20px}\n.shr2{font-size:.7rem;color:#576b95;margin-left:10px}\n.bn{opacity:0;pointer-events:none;transform:translateY(-220%);transition:transform .3s ease,opacity .2s ease}.bn.on{opacity:1;pointer-events:auto;transform:none}\n";document.head.appendChild(st);
root.innerHTML="<div class=\"stage\">\n<div class=\"phone wp1\" id=\"phone\">\n<div class=\"island\"><span id=\"isl\"></span></div>\n<div class=\"sbar\"><span id=\"clk\"></span><span><span id=\"sig\">5G</span> <span class=\"bat\"><i id=\"bt\"></i></span></span></div>\n<div class=\"hot\" id=\"hot\"></div>\n<div class=\"home\" id=\"home\">\n<div class=\"hdt\" id=\"hd\"></div>\n<div class=\"pgs\" id=\"pgs\"><div class=\"pgx\"><div class=\"wg\"><div class=\"w\" id=\"w1\"></div><div class=\"w\" id=\"w2\"></div></div><div class=\"grid\" id=\"g1\"></div></div></div>\n<div class=\"dots\" id=\"dots\"></div>\n<div class=\"dock\" id=\"dock\"></div>\n</div>\n<div class=\"app\" id=\"app\"></div>\n<div class=\"lock\" id=\"lock\"><div class=\"l1\" id=\"ld\"></div><div class=\"l2\" id=\"lt\"></div><div class=\"ntf\" id=\"ntf\"></div><div class=\"lh\">向上轻扫解锁</div></div>\n<div class=\"call\" id=\"call\"><div class=\"cav\" id=\"cav\"></div><div id=\"cn\" style=\"font-size:1.5rem;font-weight:600\"></div><div id=\"cs\" style=\"opacity:.7;font-size:.9rem\"></div><div id=\"cx\" style=\"display:none;margin:6px 24px 0;padding:10px 14px;background:rgba(255,255,255,.12);border-radius:12px;font-size:.88rem;line-height:1.5\"></div><div style=\"display:flex;gap:70px;margin-top:60px\"><button class=\"ce\" id=\"ce\">✕</button><button class=\"ca\" id=\"ca\">✆</button></div></div>\n<div class=\"cc\" id=\"cc\"><div class=\"cct\"><button id=\"tair\">飞行模式</button><button id=\"tdnd\">勿扰模式</button><button id=\"ttor\">手电筒</button></div><div style=\"margin-top:22px;font-size:.78rem;opacity:.8\">亮度</div><input type=\"range\" id=\"br\" min=\"0\" max=\"100\" value=\"80\"><div style=\"margin-top:22px;font-size:.72rem;opacity:.6;text-align:center\">点击空白处收起</div></div>\n<button class=\"bn\" id=\"bn\"></button>\n<div class=\"toast\" id=\"toast\"></div>\n<div class=\"hb\" id=\"hb\"><i></i></div>\n</div>\n<div class=\"out\">\n<div class=\"oh\"><b>我的回复 · 待同步到剧情</b><span id=\"oc\">0 条</span></div>\n<textarea id=\"ot\" readonly placeholder=\"在手机里回复消息或拨打电话后，这里会自动生成要发给剧情的文字\"></textarea>\n<div class=\"ob\"><button id=\"cp\">复制</button><button id=\"sp\" style=\"display:none\">直接发送</button><button id=\"cl\">清空</button></div>\n<div class=\"oh2\">复制后粘贴到聊天输入框发送，你的回复会在下一段正文里被接上。</div>\n</div>\n</div>";
/* ===== 以下为固定功能代码，严禁改动 ===== */
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function n(v){return parseInt(v)||0}
function last(c){var m=(c&&c.msgs)||[];return m[m.length-1]||["","","",""]}
var P=$("phone"),A=$("app"),OUT=[],tt,mt,LB={wx:"微信",qq:"QQ",sms:"信息"};
P.className="phone "+(/^wp[1-4]$/.test(D.wp)?D.wp:"wp1");
$("clk").textContent=D.time;$("hd").textContent=D.date;$("ld").textContent=D.date;$("lt").textContent=D.time;
$("bt").style.width=Math.min(100,Math.max(8,n(D.battery)||80))+"%";
$("w1").innerHTML='<span>'+esc(D.city)+'</span><b>'+esc(D.temp)+'</b><span>'+esc(D.weather)+'</span>';
var E0=(D.events||[])[0];
$("w2").innerHTML=E0?'<span>最近行程 · '+esc(E0.date)+'</span><b style="font-size:.95rem;font-weight:700;margin:4px 0">'+esc(E0.title)+'</b><span>'+esc(E0.time)+'</span>':'<span>日历</span><b style="font-size:.95rem;font-weight:700;margin-top:6px">暂无行程</b>';
function sum(k){return (D[k]||[]).reduce(function(a,c){return a+n(c.unread)},0)}
var SV={
ph:'<svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>',
sm:'<svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6C5 18.5 4.2 19.8 3 21c2 0 3.7-.8 5-1.8 1.2.5 2.6.8 4 .8 5.5 0 10-3.6 10-8S17.5 3 12 3z"/></svg>',
wx:'<svg viewBox="0 0 24 24" width="34" height="34" fill="#fff"><ellipse cx="9.5" cy="9.5" rx="7.5" ry="6.5"/><ellipse cx="16" cy="15" rx="6.5" ry="5.3" opacity=".85"/></svg>',
qq:'<svg viewBox="0 0 24 24" width="34" height="34"><ellipse cx="12" cy="13" rx="7" ry="8" fill="#fff"/><ellipse cx="12" cy="15.5" rx="4" ry="4.8" fill="#cfefff"/><circle cx="9.5" cy="9" r="1.2" fill="#111"/><circle cx="14.5" cy="9" r="1.2" fill="#111"/><path d="M10 11.5h4l-2 1.5z" fill="#ffb800"/></svg>'
};
function sv(p,c){return '<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"'+(c?' style="color:'+c+'"':'')+'>'+p+'</svg>'}
function pinw(){var c=["#ff9500","#ffcc00","#34c759","#00c7be","#32ade6","#5856d6","#af52de","#ff2d55"],h='<svg viewBox="0 0 56 56" style="position:absolute;inset:0;width:100%;height:100%;border-radius:14px"><rect width="56" height="56" fill="#fff"/>';for(var i=0;i<8;i++)h+='<ellipse cx="28" cy="16" rx="6" ry="11" fill="'+c[i]+'" opacity=".78" transform="rotate('+i*45+' 28 28)"/>';return h+'</svg>'}
function calIc(){var d=(/(\d+)日/.exec(D.date)||[0,"8"])[1],w=(/周./.exec(D.date)||["周日"])[0];return '<svg viewBox="0 0 56 56" style="position:absolute;inset:0;width:100%;height:100%;border-radius:14px"><rect width="56" height="56" fill="#fff"/><text x="28" y="15" text-anchor="middle" font-size="9" font-weight="700" fill="#ff3b30">'+w+'</text><text x="28" y="43" text-anchor="middle" font-size="27" font-weight="300" fill="#111">'+d+'</text></svg>'}
var APPS=[
{n:"美团外卖",id:"mt",c:"#111",bg:"linear-gradient(#ffe14d,#ffc300)",g:sv('<path d="M5 8.5h14l-1.2 11.500H6.200z"/><path d="M9 8.500V7a3 3 0 016 0v1.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/>')},
{n:"淘宝",id:"tb",bg:"linear-gradient(#ff8a1a,#ff5000)",g:sv('<path d="M3 12.500L12.500 3H20v7.500L10.500 20z"/><circle cx="15.800" cy="7.700" r="1.700" fill="#ff6a00"/>')},
{n:"京东",id:"jd",bg:"linear-gradient(#f0463c,#d81e14)",g:sv('<path d="M2.500 4.500h3l2.400 10.500h10.200l2-8H7" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linejoin="round" stroke-linecap="round"/><circle cx="9.800" cy="19" r="1.800"/><circle cx="17.300" cy="19" r="1.800"/>')},
{n:"饿了么",id:"el",bg:"linear-gradient(#3ab0ff,#0a82f5)",g:sv('<path d="M3 11.500h18a9 9 0 01-18 0z"/><path d="M8 8q1.300-2 0-4M12 8q1.300-2 0-4M16 8q1.300-2 0-4" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/><rect x="8" y="20.500" width="8" height="1.600" rx=".8"/>')},
{n:"支付宝",id:"zfb",bg:"linear-gradient(#3b8cff,#1264e8)",g:sv('<rect x="3" y="6.500" width="18" height="13.500" rx="3"/><path d="M3 10.500V8.500a3 3 0 013-3h11" fill="none" stroke="currentColor" stroke-width="1.600"/><circle cx="16.500" cy="13.500" r="1.700" fill="#1a6cf0"/>')},
{n:"小红书",id:"xhs",bg:"linear-gradient(#ff4d63,#f01a3c)",g:sv('<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M9 8h6M9 12h6M9 16h3.500" stroke="#f52b4a" stroke-width="1.700" stroke-linecap="round"/>')},
{n:"抖音",id:"dy",bg:"linear-gradient(#2a2a2e,#000)",g:sv('<g transform="translate(-.8 .8)" fill="#25f4ee"><path id="dn" d="M14 3h2.300a4.300 4.300 0 004.200 4.300v2.600a7 7 0 01-4.200-1.400v6.200a6 6 0 11-6-6c.3 0 .6 0 .9.1v2.700a3.300 3.300 0 103.300 3.200V3z"/></g><g transform="translate(.8 -.8)" fill="#fe2c55"><path d="M14 3h2.300a4.300 4.300 0 004.200 4.300v2.600a7 7 0 01-4.200-1.400v6.200a6 6 0 11-6-6c.3 0 .6 0 .9.1v2.700a3.300 3.300 0 103.300 3.200V3z"/></g><path d="M14 3h2.300a4.300 4.300 0 004.200 4.300v2.600a7 7 0 01-4.200-1.400v6.200a6 6 0 11-6-6c.3 0 .6 0 .9.1v2.700a3.300 3.300 0 103.300 3.200V3z"/>')},
{n:"哔哩哔哩",id:"bili",bg:"linear-gradient(#ff8fb1,#fb6a98)",g:sv('<rect x="3" y="7" width="18" height="13" rx="3.500"/><path d="M8 3.500L10.500 7M16 3.500L13.500 7" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/><circle cx="8.500" cy="13" r="1.300" fill="#fb6a98"/><circle cx="15.500" cy="13" r="1.300" fill="#fb6a98"/><path d="M10.500 16.200q1.500 1 3 0" stroke="#fb6a98" fill="none" stroke-width="1.300" stroke-linecap="round"/>')},
{n:"微博",id:"wb",bg:"linear-gradient(#ffd34e,#ff8a00)",g:sv('<path d="M2 13c2.500-5 7-7 10-7s7.500 2 10 7c-2.500 5-7 7-10 7S4.500 18 2 13z"/><circle cx="12" cy="13" r="3.800" fill="#ff8a00"/><circle cx="12" cy="13" r="1.600" fill="#fff"/><path d="M16 4.500a6 6 0 013.500 3" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/>')},
{n:"网易云音乐",id:"wy",bg:"linear-gradient(#f5304e,#d4001f)",g:sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.200" fill="#e0102a"/><path d="M6 12a6 6 0 016-6" fill="none" stroke="#e0102a" stroke-width="1.200" opacity=".6"/>')},
{n:"QQ音乐",id:"qm",bg:"linear-gradient(#45d68d,#1fae66)",g:sv('<circle cx="12" cy="12" r="9"/><path d="M14 6v8.500a2.700 2.700 0 11-1.500-2.400V8.200l4.500-1.300V5.500z" fill="#26b872"/>')},
{n:"高德地图",id:"gd",bg:"linear-gradient(#4a96ff,#1d62e8)",g:sv('<path d="M12 2l8 19-8-4-8 4z"/><path d="M12 8l3.500 8.500L12 15l-3.500 1.500z" fill="#2a74f0"/>')},
{n:"QQ邮箱",id:"qmail",bg:"linear-gradient(#4aa0ff,#1f7be8)",g:sv('<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M4 7l8 6 8-6" fill="none" stroke="#2b86f0" stroke-width="1.800" stroke-linejoin="round"/>')},
{n:"Outlook",id:"ol",bg:"linear-gradient(#1a86e0,#0b5cad)",g:sv('<rect x="8" y="5" width="13" height="14" rx="2"/><path d="M8.500 7.500l6 5 6-5" fill="none" stroke="#0f6cbd" stroke-width="1.600"/><rect x="2" y="7.500" width="10" height="10" rx="2" fill="#0a4f94"/><ellipse cx="7" cy="12.500" rx="2.300" ry="2.800" fill="none" stroke="#fff" stroke-width="1.500"/>')},
{n:"番茄小说",id:"fq",bg:"linear-gradient(#ff7a4a,#f0431d)",g:sv('<circle cx="12" cy="13.500" r="8"/><path d="M12 6.500c-1-2.500-3.500-3-5-2 2 0 3 .8 3.500 2zM12 6.500c1-2.500 3.500-3 5-2-2 0-3 .8-3.500 2z" fill="#9be58f"/>')},
{n:"相机",id:"cam",bg:"linear-gradient(#6a6a70,#38383c)",g:sv('<path d="M4 8h3l1.500-2.500h7L17 8h3a1.500 1.500 0 011.500 1.500v9A1.500 1.500 0 0120 20H4a1.500 1.500 0 01-1.500-1.500v-9A1.500 1.500 0 014 8z"/><circle cx="12" cy="13.500" r="4.200" fill="#3a3a3e"/><circle cx="12" cy="13.500" r="2.400" fill="#8e8e93"/>')},
{n:"相册",id:"pic",bg:"#fff",g:pinw()},
{n:"日历",id:"cal",bg:"#fff",g:calIc()},
{n:"天气",id:"wea",bg:"linear-gradient(#5aa9ff,#2f7fe0)",g:sv('<circle cx="9" cy="9" r="4" fill="#ffd60a"/><path d="M8 19a4 4 0 010-8 5 5 0 019.500 1.500A3.300 3.300 0 0117 19z"/>')},
{n:"备忘录",id:"nt",bg:"linear-gradient(#ffe066,#ffc400)",g:sv('<rect x="5" y="3" width="14" height="18" rx="2.500"/><rect x="5" y="3" width="14" height="4.500" rx="2" fill="#f5b800"/><path d="M8.500 11.500h7M8.500 15h7M8.500 18.500h4" stroke="#f5b800" stroke-width="1.500" stroke-linecap="round"/>')},
{n:"通讯录",id:"ct",bg:"linear-gradient(#b0b0b8,#7c7c84)",g:sv('<circle cx="12" cy="8.500" r="4"/><path d="M4.500 21c.5-4.500 3.500-7 7.500-7s7 2.500 7.500 7z"/>')},
{n:"浏览器",id:"web",bg:"linear-gradient(#5ec8ff,#1a85f5)",g:sv('<circle cx="12" cy="12" r="9.500" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M16.500 7.500l-2.500 6.500-6.500 2.500 2.500-6.500z"/>')},
{n:"计算器",id:"calc",bg:"linear-gradient(#5a5a60,#1c1c1f)",g:sv('<rect x="4.500" y="3" width="15" height="18" rx="3"/><rect x="6.500" y="5" width="11" height="4" rx="1" fill="#2c2c30"/><circle cx="8.500" cy="12.500" r="1.200" fill="#2c2c30"/><circle cx="12" cy="12.500" r="1.200" fill="#2c2c30"/><circle cx="15.500" cy="12.500" r="1.200" fill="#ff9f0a"/><circle cx="8.500" cy="16.500" r="1.200" fill="#2c2c30"/><circle cx="12" cy="16.500" r="1.200" fill="#2c2c30"/><circle cx="15.500" cy="16.500" r="1.200" fill="#ff9f0a"/>')},
{n:"时钟",id:"clock",bg:"linear-gradient(#3a3a3f,#000)",g:sv('<circle cx="12" cy="12" r="9.500" fill="none" stroke="currentColor" stroke-width="1.600"/><path d="M12 6.500V12l3.500 2" fill="none" stroke="#ff9f0a" stroke-width="1.800" stroke-linecap="round"/>')},
{n:"提醒事项",id:"rem",bg:"#fff",g:sv('<path d="M10.500 7H20M10.500 12H20M10.500 17H20" stroke="#c7c7cc" stroke-width="1.600" stroke-linecap="round"/><circle cx="6" cy="7" r="1.800" fill="#ff9500"/><circle cx="6" cy="12" r="1.800" fill="#34c759"/><circle cx="6" cy="17" r="1.800" fill="#0a84ff"/>')},
{n:"健康",id:"health",bg:"#fff",g:sv('<path d="M12 20.500S3.500 15.200 3.500 9.300A4.600 4.600 0 0112 7.200a4.600 4.600 0 018.500 2.100c0 5.900-8.500 11.200-8.500 11.200z" fill="#ff2d55"/>')},
{n:"文件",id:"files",bg:"linear-gradient(#5fb4ff,#2475e0)",g:sv('<path d="M3 6.500A2 2 0 015 4.500h4.500l2 2H19a2 2 0 012 2V18a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>')},
{n:"App Store",id:"store",bg:"linear-gradient(#4fb6ff,#0a74f0)",g:sv('<path d="M12 4L5.500 17M12 4l6.500 13M7.500 13h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5 20h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')},
{n:"设置",id:"set",bg:"linear-gradient(#a8a8b0,#76767e)",g:sv('<path d="M10.500 2h3l.5 2.600 1.800.8 2.300-1.500 2.100 2.100-1.500 2.300.8 1.800L22 10.500v3l-2.600.5-.8 1.800 1.500 2.300-2.100 2.100-2.300-1.500-1.800.8L13.500 22h-3l-.5-2.600-1.800-.8-2.300 1.500-2.100-2.100 1.500-2.300-.8-1.800L2 13.500v-3l2.600-.5.8-1.800L3.900 5.900 6 3.800l2.300 1.500 1.800-.8z"/><circle cx="12" cy="12" r="3.200" fill="#8a8a92"/>')}
];
var DOCK=[
{id:"ph",n:"电话",g:SV.ph,bg:"linear-gradient(#5fe27d,#27b94a)"},
{id:"sms",n:"信息",g:SV.sm,bg:"linear-gradient(#5fe27d,#27b94a)"},
{id:"wx",n:"微信",g:SV.wx,bg:"linear-gradient(#2fd36e,#07c160)"},
{id:"qq",n:"QQ",g:SV.qq,bg:"linear-gradient(#4cc9f9,#12b7f5)"}
];
function icon(a,lab){return '<button class="ap" data-id="'+a.id+'"><div class="ic" style="background:'+a.bg+(a.c?';color:'+a.c:'')+'">'+a.g+(a.b?'<span class="bd2">'+a.b+'</span>':'')+'</div>'+(lab?a.n:'')+'</button>'}
$("g1").innerHTML=APPS.slice(0,8).map(function(a){return icon(a,1)}).join("");
var RS=APPS.slice(8),NP=1+Math.ceil(RS.length/16);
for(var pi=0;pi<RS.length;pi+=16)$("pgs").insertAdjacentHTML("beforeend",'<div class="pgx"><div class="grid">'+RS.slice(pi,pi+16).map(function(a){return icon(a,1)}).join("")+'</div></div>');
$("dots").innerHTML=Array(NP+1).join("<i></i>");$("dots").firstChild.className="on";
$("pgs").onscroll=function(){var i=Math.round(this.scrollLeft/this.clientWidth);document.querySelectorAll("#dots i").forEach(function(d,j){d.className=j===i?"on":""})};
document.querySelectorAll("#dots i").forEach(function(d,j){d.onclick=function(){var p=$("pgs");p.scrollTo({left:j*p.clientWidth,behavior:"smooth"})}});
function toast(t){var e=$("toast");e.textContent=t;e.style.display="block";clearTimeout(tt);tt=setTimeout(function(){e.style.display="none"},1500)}
/* 锁屏与通知 */
var NM={wx:["微信","#07c160"],qq:["QQ","#12b7f5"],sms:["信息","#34c759"]};
function rntf(){
var nh="",nc=0;
["wx","qq","sms"].forEach(function(k){(D[k]||[]).forEach(function(c,i){if(n(c.unread)>0&&nc<3){nc++;nh+='<button class="nf" data-k="'+k+'" data-i="'+i+'"><div class="nfa" style="background:'+NM[k][1]+'"></div><div class="nfm"><div class="nfh"><b>'+NM[k][0]+'</b><span>'+esc(c.time)+'</span></div><div class="nft">'+esc(c.name)+'</div><div class="nfb">'+esc(last(c)[1])+'</div></div></button>'}})});
$("ntf").innerHTML=nh;
document.querySelectorAll(".nf").forEach(function(b){b.onclick=function(e){e.stopPropagation();unlock();openApp(b.dataset.k);thread(b.dataset.k,+b.dataset.i)}});
}
function unlock(){$("lock").classList.add("off")}
rntf();
function rdock(){
DOCK.forEach(function(a){a.b=(a.id==="sms"||a.id==="wx"||a.id==="qq")?sum(a.id):0});
$("dock").innerHTML=DOCK.map(function(a){return icon(a,0)}).join("");bindAp();
}
function bindAp(){document.querySelectorAll(".ap").forEach(function(b){b.onclick=function(){openApp(b.dataset.id)}})}
var y0=0;$("lock").addEventListener("touchstart",function(e){y0=e.touches[0].clientY});
$("lock").addEventListener("touchend",function(e){if(y0-e.changedTouches[0].clientY>40)unlock()});
$("lock").onclick=function(e){if(e.target===$("lock")||e.target.className==="lh")unlock()};
$("hb").onclick=function(){if(!$("lock").classList.contains("off"))unlock();else closeApp()};
function shell(o){
clearInterval(mt);VIEW=null;
A.innerHTML='<div class="hd'+(o.big?' big':'')+'" style="background:'+o.hb+';color:'+o.hf+'">'+'<button class="bk" id="bk">‹ '+esc(o.back?(o.backTxt||"返回"):"主屏幕")+'</button>'+'<div class="tt">'+o.title+'</div></div><div class="bdy" id="bdy" style="background:'+(o.bg||"#fff")+'">'+o.body+'</div>'+(o.foot||"");
P.classList.toggle("lt",!o.dark);
$("bk").onclick=o.back||closeApp;
A.classList.add("on");
}
var FN={};
function openApp(id){
if(id==="wx"||id==="qq"||id==="sms")chats(id);
else if(id==="ph")dial();
else if(FN[id])FN[id]();
}
function closeApp(){clearInterval(mt);A.classList.remove("on");P.classList.remove("lt")}
var T={
wx:{n:"微信",hb:"#ededed",hf:"#111",bg:"#ededed",me:"#95ec69",mf:"#111",th:"#fff",tf:"#111",rad:"6px",ar:"8px",send:"#07c160",dark:0},
qq:{n:"QQ",hb:"linear-gradient(135deg,#12b7f5,#5bd0ff)",hf:"#fff",bg:"#f2f6fa",me:"#12b7f5",mf:"#fff",th:"#fff",tf:"#111",rad:"14px",ar:"50%",send:"#12b7f5",dark:1},
sms:{n:"信息",hb:"#fff",hf:"#111",bg:"#fff",me:"#0a84ff",mf:"#fff",th:"#e9e9eb",tf:"#111",rad:"18px",ar:"50%",send:"#0a84ff",dark:0}
};
var TB={wx:[["chat","微信"],["con","通讯录"],["find","发现"],["me","我"]],qq:[["chat","消息"],["con","联系人"],["dyn","动态"]]},ST={wx:"chat",qq:"chat"};
function tabbar(k){return '<div class="tabs" id="tb">'+TB[k].map(function(x){var on=ST[k]===x[0];return '<button data-t="'+x[0]+'"'+(on?' class="on" style="color:'+T[k].send+'"':'')+'>'+x[1]+'</button>'}).join("")+'</div>'}
function chatOf(k,name){var L=D[k]=D[k]||[];for(var i=0;i<L.length;i++)if(L[i].name===name)return L[i];var x=(D.contacts||[]).filter(function(c){return c.name===name})[0]||{};var c={name:name,color:x.color||"#64748b",time:"",unread:0,msgs:[]};L.push(c);return c}
function sendTo(k,name,v){chatOf(k,name).msgs.push(["m",v,"","","p"]);OUT.push(LB[k]+"·"+name+"："+v);sync()}
function goChat(k,name){chatOf(k,name);var L=D[k];for(var i=0;i<L.length;i++)if(L[i].name===name)return thread(k,i)}
function chats(k){
var t=T[k],tab=ST[k]||"chat",body="",title=t.n;
if(tab==="dyn"){ST[k]="chat";return moments("qzone")}
if(tab==="chat"){
body=(D[k]||[]).map(function(c,i){var u=n(c.unread);
return '<button class="r" data-i="'+i+'">'+((k==="sms"&&u)?'<span class="dot"></span>':'')+'<div class="av" style="background:'+esc(c.color)+';border-radius:'+t.ar+'">'+esc((c.name||"?").charAt(0))+((k!=="sms"&&u)?'<span class="bd2">'+u+'</span>':'')+'</div><div class="rm"><div class="rn"><span>'+esc(c.name)+'</span><small>'+esc(c.time)+'</small></div><div class="rp">'+esc(last(c)[1])+'</div></div></button>'}).join("")||'<div class="empty">暂无消息</div>';
}else if(tab==="con"){
title=k==="wx"?"通讯录":"联系人";
body=(D.contacts||[]).map(function(c){return '<button class="r cr" data-n="'+esc(c.name)+'"><div class="av" style="background:'+esc(c.color)+';border-radius:'+t.ar+'">'+esc((c.name||"?").charAt(0))+'</div><div class="rm"><div class="rn"><span>'+esc(c.name)+'</span></div><div class="rp">'+esc(c.tel)+'</div></div></button>'}).join("")||'<div class="empty">暂无联系人</div>';
}else if(tab==="find"){
title="发现";
body=[["mo","朋友圈"],["sao","扫一扫"],["look","看一看"],["mini","小程序"]].map(function(x){return '<button class="fd" data-a="'+x[0]+'"><span>'+x[1]+'</span><span>›</span></button>'}).join("");
}else if(tab==="me"){
title="";
body='<div class="r" style="padding:24px 16px"><div class="av" style="width:60px;height:60px;background:#64748b;border-radius:10px">'+esc((D.owner||"我").charAt(0))+'</div><div class="rm"><div class="rn" style="font-size:1.1rem"><span>'+esc(D.owner)+'</span></div><div class="rp">'+esc(D.mytel)+'</div></div></div>'+[["wal","服务"],["fav","收藏"],["mo","朋友圈"],["set","设置"]].map(function(x){return '<button class="fd" data-a="'+x[0]+'"><span>'+x[1]+'</span><span>›</span></button>'}).join("");
}else{toast("该页面暂未开放");ST[k]="chat";return chats(k)}
shell({title:title,hb:t.hb,hf:t.hf,bg:"#fff",body:body,dark:t.dark,big:k==="sms",foot:k==="sms"?"":tabbar(k)});
VIEW=tab==="chat"?{k:k,t:"ls"}:null;
A.querySelectorAll(".r[data-i]").forEach(function(r){r.onclick=function(){thread(k,+r.dataset.i)}});
A.querySelectorAll(".cr").forEach(function(r){r.onclick=function(){goChat(k,r.dataset.n)}});
A.querySelectorAll(".fd").forEach(function(r){r.onclick=function(){var a=r.dataset.a;if(a==="mo")moments("moments");else if(a==="sao")scan();else if(a==="look")look();else if(a==="mini")minis();else if(a==="wal")wallet();else if(a==="fav")notes();else setApp()}});
if(k!=="sms")A.querySelectorAll("#tb button").forEach(function(b){b.onclick=function(){ST[k]=b.dataset.t;chats(k)}});
}
var MO={
moments:{lab:"朋友圈",bt:"发现",hb:"#ededed",hf:"#111",d:0,ac:"#07c160",ph:"发表动态…",bk:"wx"},
qzone:{lab:"QQ空间",bt:"QQ",hb:"linear-gradient(135deg,#12b7f5,#5bd0ff)",hf:"#fff",d:1,ac:"#12b7f5",ph:"发表动态…",bk:"qq"},
xhs:{lab:"小红书",hb:"#ff2442",hf:"#fff",d:1,ac:"#ff2442",ph:"分享新鲜事…"},
wb:{lab:"微博",hb:"#ff8200",hf:"#fff",d:1,ac:"#ff8200",ph:"有什么新鲜事想告诉大家…"},
dy:{lab:"抖音",hb:"#161823",hf:"#fff",d:1,ac:"#fe2c55",ph:"发布作品文案…"},
bili:{lab:"哔哩哔哩",hb:"#fb7299",hf:"#fff",d:1,ac:"#fb7299",ph:"发布动态…"}
};
function moments(key){
var M=MO[key],L=D[key]=D[key]||[],lab=M.lab,tg=null;
function html(){return L.map(function(x,i){var cm=(x.comments||[]).filter(function(c){return c[1]}).map(function(c){return '<div><b style="color:#576b95">'+esc(c[0])+'</b>：'+esc(c[1])+'</div>'}).join("");
return '<div class="mo"><div class="av" style="width:40px;height:40px;background:'+esc(x.color)+';border-radius:6px">'+esc((x.name||"?").charAt(0))+'</div><div style="flex:1;min-width:0"><b style="color:#576b95;font-size:.9rem">'+esc(x.name)+'</b><div class="tx">'+esc(x.text)+'</div>'+(SC.indexOf(x.scene)>=0?'<div style="width:120px;height:120px;border-radius:6px;overflow:hidden;margin:6px 0">'+scene(x.scene)+'</div>':'')+'<small>'+esc(x.time)+(x.p?' · 待同步':'')+'</small><button class="lk" data-i="'+i+'">♡ 赞</button><button class="cmt" data-i="'+i+'">评论</button>'+(M.bk?'':'<button class="shr2" data-i="'+i+'">分享</button>')+''+((x.likes||cm)?'<div class="cm">'+(x.likes?'♡ '+esc(x.likes):'')+cm+'</div>':'')+'</div></div>'}).join("")||'<div class="empty">暂无内容</div>'}
function bind(){
A.querySelectorAll(".lk").forEach(function(b){b.onclick=function(){var x=L[+b.dataset.i];if((x.likes||"").indexOf(D.owner)<0){x.likes=(x.likes?x.likes+"、":"")+D.owner;OUT.push(lab+"·给 "+x.name+" 的动态点赞");sync();draw()}}});
A.querySelectorAll(".shr2").forEach(function(b){b.onclick=function(){OUT.push(lab+"·分享了 "+L[+b.dataset.i].name+" 的动态");sync();toast("已分享")}});
A.querySelectorAll(".cmt").forEach(function(b){b.onclick=function(){tg=+b.dataset.i;$("mi").placeholder="评论 "+L[tg].name+"：";$("mi").focus()}})}
function draw(){$("bdy").innerHTML=html();bind()}
shell({title:lab,hb:M.hb,hf:M.hf,bg:"#fff",dark:M.d,body:html(),back:M.bk?function(){chats(M.bk)}:null,backTxt:M.bt,
foot:'<div class="in"><input id="mi" placeholder="'+M.ph+'" autocomplete="off"><button id="ms" style="background:'+M.ac+'">发送</button></div>'});
bind();
$("ms").onclick=function(){var v=$("mi").value.trim();if(!v)return;
if(tg===null){L.unshift({name:D.owner,color:"#64748b",text:v,time:D.time,likes:"",comments:[],p:1});OUT.push(lab+"·发布："+v)}
else{var x=L[tg];(x.comments=x.comments||[]).push([D.owner,v]);OUT.push(lab+"·评论 "+x.name+"："+v);tg=null;$("mi").placeholder=M.ph}
$("mi").value="";sync();draw()};
}
function card(txt){
var m;
if(m=/^\[红包\](.*)$/.exec(txt))return {h:'<div class="cd"><span class="e">🧧</span><div><b>'+esc(m[1]||"恭喜发财")+'</b><small>微信红包</small></div></div>',c:"#f79c3a"};
if(m=/^\[转账\](.*)$/.exec(txt))return {h:'<div class="cd"><span class="e">💸</span><div><b>¥'+esc(m[1])+'</b><small>微信转账</small></div></div>',c:"#f79c3a"};
if(m=/^\[图片\](.*)$/.exec(txt))return {h:'<div style="width:130px;height:130px;border-radius:6px;overflow:hidden;position:relative">'+pimg((D.photos||[]).filter(function(p){return p.cap===m[1]})[0]||{cap:m[1]})+'<span style="position:absolute;left:0;right:0;bottom:0;padding:12px 6px 4px;font-size:.62rem;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.6))">'+esc(m[1])+'</span></div>',c:"#fff"};
if(m=/^\[语音\](.*)$/.exec(txt))return {h:'<div style="min-width:'+(60+Math.min(80,n(m[1])*4))+'px">▶ )))&nbsp;&nbsp;'+esc(n(m[1]))+'″</div>',c:null};
return null;
}
function thread(k,i){
var t=T[k],c=D[k][i];
c.unread=0;
function bub(){var lt="";return (c.msgs||[]).map(function(m){
var me=m[0]==="m",tm=m[3]&&m[3]!==lt?'<div class="ts">'+esc(m[3])+'</div>':"";if(m[3])lt=m[3];
var av=(k==="sms")?'':'<div class="av" style="background:'+(me?'#64748b':esc(c.color))+';border-radius:'+t.ar+'">'+esc((me?(D.owner||"我"):(m[2]||c.name)).charAt(0))+'</div>';
var who=(!me&&m[2])?'<div class="who">'+esc(m[2])+'</div>':'';
var cd=(k==="wx")?card(m[1]):null,bg=me?t.me:t.th,fg=me?t.mf:t.tf,inner=esc(m[1]);
if(cd){inner=cd.h;if(cd.c){bg=cd.c;fg="#fff"}}
return tm+'<div class="m'+(me?' me':'')+'">'+av+'<div>'+who+'<div class="bub" style="border-radius:'+t.rad+';background:'+bg+';color:'+fg+'">'+inner+'</div>'+(m[4]==="p"?'<div class="who pd">待同步到剧情</div>':'')+'</div></div>';
}).join("")}
shell({title:esc(c.name),hb:t.hb,hf:t.hf,bg:t.bg,dark:t.dark,body:'<div class="th" id="th">'+bub()+'</div>',back:function(){chats(k)},backTxt:t.n,
foot:'<div class="in">'+(k==="wx"?'<button id="hb1" class="mb2">🧧</button><button id="tf1" class="mb2">💸</button>':'')+'<input id="inp" placeholder="'+(k==="sms"?"iMessage":"输入消息…")+'" autocomplete="off"><button id="sd" style="background:'+t.send+'">发送</button></div>'});
var b=$("bdy");b.scrollTop=b.scrollHeight;VIEW={k:k,i:i,t:"th"};
function put(v){c.msgs.push(["m",v,"","","p"]);OUT.push(LB[k]+"·"+c.name+"："+v);$("th").innerHTML=bub();b.scrollTop=b.scrollHeight;sync()}
function send(){var v=$("inp").value.trim();if(!v)return;$("inp").value="";put(v)}
if(k==="wx"){$("hb1").onclick=function(){var v=$("inp").value.trim()||"恭喜发财";$("inp").value="";put("[红包]"+v)};
$("tf1").onclick=function(){var v=$("inp").value.trim();if(!/^\d+(\.\d+)?$/.test(v)){toast("先在输入框填转账金额");return}if(!pay("wx",v,"转账给 "+c.name))return;$("inp").value="";put("[转账]"+v)}}
$("sd").onclick=send;$("inp").onkeydown=function(e){if(e.key==="Enter")send()};
}
function dial(){
var ks=[["1",""],["2","ABC"],["3","DEF"],["4","GHI"],["5","JKL"],["6","MNO"],["7","PQRS"],["8","TUV"],["9","WXYZ"],["*",""],["0","+"],["#",""]];
var ty={in:"已接",out:"呼出",miss:"未接"};
var rec=(D.calls||[]).map(function(c){var ms=c.type==="miss";return '<button class="r" data-n="'+esc(c.name)+'"><div class="rm"><div class="rn" style="color:'+(ms?'#ff3b30':'#111')+'"><span>'+esc(c.name)+'</span><small>'+esc(c.time)+'</small></div><div class="rp">'+(ty[c.type]||"通话")+'</div></div></button>'}).join("")||'<div class="empty">暂无通话记录</div>';
var con=(D.contacts||[]).map(function(c){return '<button class="r" data-n="'+esc(c.name)+'"><div class="av" style="background:'+esc(c.color)+';border-radius:50%">'+esc((c.name||"?").charAt(0))+'</div><div class="rm"><div class="rn"><span>'+esc(c.name)+'</span></div><div class="rp">'+esc(c.tel)+'</div></div></button>'}).join("")||'<div class="empty">暂无联系人</div>';
var kp='<div class="num" id="nm">&nbsp;</div><div class="keys">'+ks.map(function(k){return '<button class="key" data-k="'+k[0]+'">'+k[0]+'<small>'+k[1]+'</small></button>'}).join("")+'</div><button class="go" id="go">✆</button>';
shell({title:"电话",hb:"#f7f7f7",hf:"#111",bg:"#fff",dark:0,body:'<div id="v1">'+rec+'</div><div id="v3" style="display:none">'+con+'</div><div id="v2" style="display:none">'+kp+'</div>',
foot:'<div class="tabs"><button class="on" id="t1">最近通话</button><button id="t3">通讯录</button><button id="t2">拨号键盘</button></div>'});
var s="";
function tab(a){["1","2","3"].forEach(function(x){$("v"+x).style.display=x===a?"block":"none";$("t"+x).className=x===a?"on":""})}
$("t1").onclick=function(){tab("1")};$("t2").onclick=function(){tab("2")};$("t3").onclick=function(){tab("3")};
A.querySelectorAll(".key").forEach(function(b){b.onclick=function(){s+=b.dataset.k;$("nm").textContent=s}});
$("nm").onclick=function(){s=s.slice(0,-1);$("nm").innerHTML=s||"&nbsp;"};
$("go").onclick=function(){if(s)call(s)};
A.querySelectorAll(".r[data-n]").forEach(function(r){r.onclick=function(){call(r.dataset.n)}});
}
var VIEW=null,CALL=null,ringT,_bnT;
function colorOf(nm){var c=(D.contacts||[]).filter(function(x){return x.name===nm})[0];return c?c.color:"#64748b"}
function banner(app,title,text,color,cb){
if(DND)return;
var b=$("bn");b.innerHTML='<i style="background:'+color+'"></i><div><b>'+esc(app)+' · '+esc(title)+'</b><span>'+esc(text)+'</span></div>';
b.classList.add("on");clearTimeout(_bnT);_bnT=setTimeout(function(){b.classList.remove("on")},4500);
b.onclick=function(){b.classList.remove("on");cb()};
}
function fire(e){
if(!e||!e.from)return;
if(AIR){HELD.push(e);return}
if(e.app==="call"){ring(e);return}
if(e.app==="moments"){(D.moments=D.moments||[]).unshift({name:e.from,color:colorOf(e.from),text:e.text,time:e.time||D.time,likes:"",comments:[],scene:e.scene||""});banner("朋友圈",e.from,"发布了新动态","#07c160",function(){unlock();ST.wx="find";openApp("wx");moments("moments")});return}
var k=e.app;if(!LB[k])return;
var c=chatOf(k,e.from);c.msgs.push(["t",e.text,"",e.time||D.time]);c.unread=n(c.unread)+1;c.time=e.time||D.time;
rdock();rntf();
if(VIEW&&VIEW.k===k&&VIEW.t==="th"&&D[k][VIEW.i]===c){thread(k,VIEW.i);return}
if(VIEW&&VIEW.k===k&&VIEW.t==="ls")chats(k);
banner(LB[k],e.from,e.text,NM[k][1],function(){unlock();openApp(k);goChat(k,e.from)});
}
function ring(e){
CALL={in:1,e:e};if(DND){CALL.timeout=1;endCall();return}
$("cav").textContent=e.from.charAt(0);$("cn").textContent=e.from;$("cs").textContent="来电…";$("cx").style.display="none";$("ca").style.display="block";$("call").classList.add("on");
clearTimeout(ringT);ringT=setTimeout(function(){if(CALL){CALL.timeout=1;endCall()}},20000);
}
$("ca").onclick=function(){if(!CALL||!CALL.in)return;clearTimeout(ringT);CALL.ans=1;$("ca").style.display="none";$("cs").textContent="通话中";$("cx").textContent=CALL.e.from+"：“"+CALL.e.text+"”";$("cx").style.display="block"};
function endCall(){
clearTimeout(tt);clearTimeout(ringT);var c=CALL;CALL=null;$("call").classList.remove("on");
if(c&&c.in){var r=c.ans?"ans":(c.timeout?"miss":"rej");
(D.calls=D.calls||[]).unshift({name:c.e.from,type:r==="ans"?"in":"miss",time:D.time});
OUT.push("电话·"+(r==="ans"?"接听了 ":r==="miss"?"未接 ":"挂断了 ")+c.e.from+" 的来电");sync()}
}
$("ce").onclick=endCall;
function call(name){
CALL={in:0};OUT.push("电话·拨打了 "+name);sync();
$("cav").textContent=name.charAt(0);$("cn").textContent=name;$("cs").textContent="正在呼叫…";$("cx").style.display="none";$("ca").style.display="none";$("call").classList.add("on");
clearTimeout(tt);tt=setTimeout(function(){$("cs").textContent="对方暂时无法接听"},4000);
}
(D.pushes||[]).forEach(function(e){setTimeout(function(){fire(e)},(n(e&&e.after)||10)*1000)});
$("w1").onclick=function(){openApp("wea")};$("w2").onclick=function(){openApp("cal")};
function pay(src,amt,title){
var a=parseFloat(amt)||0,k=src==="wx"?"balance":"alipay",b=parseFloat(D[k])||0;
if(a<=0){toast("金额不正确");return 0}
if(b<a){toast("余额不足");return 0}
D[k]=(b-a).toFixed(2);(D.bills=D.bills||[]).unshift({app:src==="wx"?"微信":"支付宝",title:title,amt:"-"+a.toFixed(2),time:D.time,p:1});return 1}
function bills(app){
var L=(D.bills||[]).filter(function(b){return !app||b.app===app});
return L.slice(0,8).map(function(b){return '<div class="nt" style="display:flex;justify-content:space-between;align-items:center"><div><b style="font-weight:600">'+esc(b.title)+'</b><span>'+esc(b.time)+(b.p?' · 待同步':'')+'</span></div><b style="color:'+(String(b.amt).charAt(0)==="-"?"#111":"#07c160")+'">'+esc(b.amt)+'</b></div>'}).join("")||'<div class="empty">暂无账单</div>'}
function notes(){
var L=D.notes||[];
var rows=L.map(function(x,i){return '<button class="nt" data-i="'+i+'"><b>'+esc(x.title)+'</b><span>'+esc(x.time)+'</span></button>'}).join("")||'<div class="empty">暂无备忘</div>';
shell({title:"备忘录",hb:"#f7f7f7",hf:"#b8860b",bg:"#fff",dark:0,body:rows});
A.querySelectorAll(".nt").forEach(function(b){b.onclick=function(){var x=L[+b.dataset.i];
shell({title:"",hb:"#f7f7f7",hf:"#b8860b",bg:"#fff",dark:0,back:notes,backTxt:"备忘录",body:'<div class="nbody"><b style="font-size:1.2rem">'+esc(x.title)+'</b><br><span style="color:#999;font-size:.75rem">'+esc(x.time)+'</span><br><br>'+esc(x.body)+'</div>'})}});
}
function cal(sel){
var L=D.events=D.events||[];
var mm=n((/(\d+)月/.exec(D.date)||[])[1])||1,dd=n((/(\d+)日/.exec(D.date)||[])[1])||1,wk="日一二三四五六".indexOf((/周(.)/.exec(D.date)||[])[1]||"日");if(wk<0)wk=0;
var first=((wk-(dd-1))%7+7)%7,yr=new Date().getFullYear(),dm=[31,((yr%4===0&&yr%100!==0)||yr%400===0)?29:28,31,30,31,30,31,31,30,31,30,31][mm-1]||30;
sel=sel||dd;
function dayOf(e){var m=/(\d+)\D+(\d+)/.exec(String(e.date));return m?[+m[1],+m[2]]:[0,0]}
var cells="周日一二三四五六".split("").slice(0,0);
var h="日一二三四五六".split("").map(function(x){return '<b>'+x+'</b>'}).join("");
for(var i=0;i<first;i++)h+='<div></div>';
for(var d=1;d<=dm;d++){var has=L.some(function(e){var x=dayOf(e);return x[0]===mm&&x[1]===d});h+='<div class="cd2'+(d===dd?' t':'')+(d===sel?' s':'')+(has?' h':'')+'" data-d="'+d+'"><span>'+d+'</span><i></i></div>'}
var day=L.filter(function(e){var x=dayOf(e);return x[0]===mm&&x[1]===sel});
var list=day.map(function(x){var gi=L.indexOf(x);return '<button class="ev" data-i="'+gi+'" style="--c:'+esc(x.color||"#e11d48")+'"><span>'+esc(x.time)+(x.p?' · 待同步':'')+'</span><b>'+esc(x.title)+'</b><span>'+esc(x.place)+'</span></button>'}).join("")||'<div class="empty" style="padding:18px">'+mm+'月'+sel+'日 暂无日程</div>';
shell({title:mm+"月",hb:"#f2f2f7",hf:"#e11d48",bg:"#f2f2f7",dark:0,body:'<div class="cg" style="background:#fff;padding-bottom:6px">'+h+'</div><div style="padding:10px 14px 0;font-size:.78rem;color:#8e8e93">'+mm+'月'+sel+'日</div>'+list+'<div class="gp" style="margin-top:10px"><small>添加日程</small><input id="et" class="si2" placeholder="日程标题" autocomplete="off"><button class="sb2" id="ea" style="width:100%;margin-top:10px;background:#e11d48">添加到 '+mm+'月'+sel+'日</button></div>'});
A.querySelectorAll(".cd2").forEach(function(c){c.onclick=function(){cal(+c.dataset.d)}});
A.querySelectorAll(".ev").forEach(function(b){b.onclick=function(){var x=L[+b.dataset.i];
shell({title:"",hb:"#f2f2f7",hf:"#e11d48",bg:"#f2f2f7",dark:0,back:function(){cal(sel)},backTxt:"日历",body:'<div class="nbody"><b style="font-size:1.2rem">'+esc(x.title)+'</b><br><span style="color:#64748b;font-size:.8rem">'+esc(x.date)+' · '+esc(x.time)+'<br>'+esc(x.place)+'</span><br><br>'+esc(x.note)+'</div>'})}});
$("ea").onclick=function(){var t=$("et").value.trim();if(!t){toast("请填写日程标题");return}
L.push({date:mm+"."+(sel<10?"0":"")+sel,title:t,place:"",time:"",note:"",color:"#e11d48",p:1});OUT.push("日历·添加了日程："+t+"（"+mm+"月"+sel+"日）");sync();toast("已添加");cal(sel)};
}
function wea(){
var F=D.forecast||[];
shell({title:"天气",hb:"#4a90e2",hf:"#fff",dark:1,bg:"linear-gradient(#4a90e2,#9ccfff)",body:'<div style="color:#fff;text-align:center;padding:18px 0 8px"><div style="font-size:1.1rem">'+esc(D.city)+'</div><div style="font-size:4rem;font-weight:200;line-height:1.1">'+esc(D.temp)+'</div><div>'+esc(D.weather)+'</div></div><div class="gp"><small>未来几天</small>'+(F.map(function(f){return '<div class="fcr"><span>'+esc(f.d)+'</span><span>'+esc(f.w)+'</span><span>'+esc(f.t)+'</span></div>'}).join("")||'<div class="empty" style="padding:16px">暂无预报</div>')+'</div>'});
}
function pimg(x){return x.src?'<img src="'+esc(x.src)+'" style="width:100%;height:100%;object-fit:cover;display:block" alt="">':scene(skind(x))}
function loadImg(f,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,720/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.8))};im.src=r.result};r.readAsDataURL(f)}
function pics(){
var L=D.photos=D.photos||[];
var g=L.map(function(x,i){return '<button class="pt" data-i="'+i+'">'+pimg(x)+'<span>'+esc(x.cap)+'</span></button>'}).join("");
shell({title:"相册",hb:"#fff",hf:"#111",bg:"#fff",dark:0,body:'<div style="padding:10px 14px"><input id="pc" class="si2" style="margin:0 0 8px" placeholder="照片描述（发给剧情时用）" autocomplete="off"><label class="sb2" style="display:block;text-align:center;background:#0a84ff">导入真实照片<input id="fi2" type="file" accept="image/*" style="display:none"></label></div>'+(g?'<div class="ph3">'+g+'</div>':'<div class="empty">暂无照片</div>')});
A.querySelectorAll(".pt").forEach(function(b){b.onclick=function(){photoView(L[+b.dataset.i],pics,"相册")}});
$("fi2").onchange=function(){var f=this.files[0];if(!f)return;var v=$("pc").value.trim()||"一张照片";loadImg(f,function(u){L.unshift({cap:v,src:u,time:D.time,loc:D.city});OUT.push("相册·导入了一张照片："+v);sync();pics();toast("已导入")})};
}
function ctApp(){
var L=D.contacts=D.contacts||[];
var rows='<button class="r" id="nc" style="color:#0a84ff;font-weight:600">＋ 新建联系人</button>'+(L.map(function(c,i){return '<button class="r" data-i="'+i+'"><div class="av" style="background:'+esc(c.color)+';border-radius:50%">'+esc((c.name||"?").charAt(0))+'</div><div class="rm"><div class="rn"><span>'+esc(c.name)+'</span><small>'+esc(c.rel)+'</small></div><div class="rp">'+esc(c.tel)+'</div></div></button>'}).join("")||'<div class="empty">暂无联系人</div>');
shell({title:"通讯录",hb:"#fff",hf:"#111",bg:"#fff",dark:0,body:rows});
$("nc").onclick=function(){
shell({title:"新建联系人",hb:"#f2f2f7",hf:"#0a84ff",bg:"#f2f2f7",dark:0,back:ctApp,backTxt:"通讯录",body:'<div style="padding:14px"><input id="cn1" class="si2" placeholder="姓名" autocomplete="off"><input id="ct1" class="si2" placeholder="手机号" autocomplete="off"><input id="cr1" class="si2" placeholder="关系" autocomplete="off"><button class="sb2" id="cs1" style="width:100%;margin-top:12px">保存</button></div>'});
$("cs1").onclick=function(){var nm=$("cn1").value.trim(),tl=$("ct1").value.trim();if(!nm){toast("请填写姓名");return}
L.push({name:nm,tel:tl,rel:$("cr1").value.trim(),wx:"",qq:"",note:"",color:["#f59e0b","#6366f1","#ec4899","#10b981","#0ea5e9"][L.length%5]});OUT.push("通讯录·新建联系人："+nm+(tl?"（"+tl+"）":""));sync();ctApp()}};
A.querySelectorAll(".r[data-i]").forEach(function(r){r.onclick=function(){var i=+r.dataset.i,c=L[i];
var bt=[["电话","✆","#34c759"],["信息","✉","#0a84ff"],["微信","微","#07c160"],["QQ","Q","#12b7f5"]].map(function(b){return '<button class="cb" data-a="'+b[0]+'"><span style="background:'+b[2]+'">'+b[1]+'</span>'+b[0]+'</button>'}).join("");
shell({title:"",hb:"#f2f2f7",hf:"#0a84ff",bg:"#f2f2f7",dark:0,back:ctApp,backTxt:"通讯录",body:'<div style="text-align:center;padding:10px 0 18px"><div class="av" style="margin:0 auto;width:84px;height:84px;font-size:2rem;background:'+esc(c.color)+';border-radius:50%">'+esc((c.name||"?").charAt(0))+'</div><div style="font-size:1.3rem;font-weight:700;margin-top:10px">'+esc(c.name)+'</div><div style="color:#8e8e93;font-size:.82rem;margin-top:2px">'+esc(c.rel)+'</div></div><div style="display:flex;justify-content:center;gap:14px;padding:0 10px 16px">'+bt+'</div><div class="gp"><small>手机号码</small><div>'+esc(c.tel)+'</div></div>'+(c.wx?'<div class="gp"><small>微信号</small><div>'+esc(c.wx)+'</div></div>':'')+(c.qq?'<div class="gp"><small>QQ号</small><div>'+esc(c.qq)+'</div></div>':'')+'<div class="gp"><small>备注</small><input id="nt1" class="si2" style="margin:0" value="'+esc(c.note)+'" autocomplete="off"><div style="display:flex;gap:8px;margin-top:10px"><button class="sb2" id="ns1" style="flex:1">保存备注</button><button class="sb2" id="nd1" style="flex:1;background:#ff3b30">删除联系人</button></div></div>'});
A.querySelectorAll(".cb").forEach(function(b){b.onclick=function(){var a=b.dataset.a;if(a==="电话")call(c.name);else goChat(a==="信息"?"sms":a==="微信"?"wx":"qq",c.name)}});
$("ns1").onclick=function(){c.note=$("nt1").value.trim();OUT.push("通讯录·修改了 "+c.name+" 的备注："+c.note);sync();toast("备注已保存")};
$("nd1").onclick=function(){L.splice(i,1);OUT.push("通讯录·删除了联系人 "+c.name);sync();ctApp()};
}});
}
function setWp(w){["wp1","wp2","wp3","wp4"].forEach(function(x){P.classList.remove(x)});P.classList.add(w);D.wp=w}
function setApp(){
var cs={wp1:"linear-gradient(135deg,#5b4bd6,#ff8a6b)",wp2:"linear-gradient(135deg,#0f2a6b,#8fd3ff)",wp3:"linear-gradient(135deg,#050510,#3b2c5c)",wp4:"linear-gradient(135deg,#ff9a9e,#ffe8d6)"};
var sw=["wp1","wp2","wp3","wp4"].map(function(w){return '<button class="sw" data-w="'+w+'" style="background:'+cs[w]+'"></button>'}).join("");
shell({title:"设置",hb:"#f2f2f7",hf:"#111",bg:"#f2f2f7",dark:0,body:'<div class="gp" style="display:flex;gap:12px;align-items:center"><div class="av" style="width:56px;height:56px;background:#64748b;border-radius:50%">'+esc((D.owner||"我").charAt(0))+'</div><div><b style="font-size:1.05rem">'+esc(D.owner)+'</b><div style="color:#8e8e93;font-size:.8rem;margin-top:3px">'+esc(D.mytel)+'</div></div></div><div class="gp"><small>电量</small><div>'+(n(D.battery)||80)+'%</div></div><div class="gp"><small>当前位置</small><div>'+esc(D.city)+' · '+esc(D.weather)+' '+esc(D.temp)+'</div></div><div class="gp"><small>壁纸</small><div style="display:flex;gap:12px;margin-top:8px">'+sw+'</div></div>'});
A.querySelectorAll(".sw").forEach(function(b){b.onclick=function(){setWp(b.dataset.w);toast("壁纸已更换")}});
}
function scan(){
shell({title:"扫一扫",hb:"#000",hf:"#fff",bg:"#111",dark:1,back:function(){chats("wx")},backTxt:"发现",body:'<div style="display:flex;flex-direction:column;align-items:center;padding:30px 20px;color:#fff;gap:16px"><div class="scn"><i></i></div><div style="font-size:.8rem;opacity:.8">将二维码放入框内，并写下你扫到的内容</div><input id="si" class="si" placeholder="如：餐厅点餐码 / 名片二维码"><button class="sb2" id="sk">确定</button></div>'});
$("sk").onclick=function(){var v=$("si").value.trim();if(!v){toast("请写下扫码内容");return}OUT.push("微信·扫一扫："+v);sync();$("si").value="";toast("已记录到回复区")};
}
function reader(p,back,bt,lab){
OUT.push(lab+"·阅读了《"+p.title+"》");sync();
shell({title:"",hb:"#fff",hf:"#111",bg:"#fff",dark:0,back:back,backTxt:bt,body:'<div class="nbody"><b style="font-size:1.15rem;line-height:1.5">'+esc(p.title)+'</b><br><span style="color:#999;font-size:.75rem">'+esc(p.site)+'</span><br><br>'+esc(p.summary)+'</div>'});
}
function look(){
var L=D.pages||[];
var h=L.map(function(p,i){return '<button class="nt" data-i="'+i+'"><b>'+esc(p.title)+'</b><span>'+esc(p.site)+'</span></button>'}).join("")||'<div class="empty">暂无文章</div>';
shell({title:"看一看",hb:"#ededed",hf:"#111",bg:"#fff",dark:0,body:h,back:function(){chats("wx")},backTxt:"发现"});
A.querySelectorAll(".nt").forEach(function(b){b.onclick=function(){reader(L[+b.dataset.i],look,"看一看","看一看")}});
}
function minis(){
var L=["外卖","打车","购物","电影票","音乐","天气"];
shell({title:"小程序",hb:"#ededed",hf:"#111",bg:"#fff",dark:0,body:L.map(function(x){return '<button class="fd" data-n="'+x+'"><span>'+x+'</span><span>›</span></button>'}).join(""),back:function(){chats("wx")},backTxt:"发现"});
A.querySelectorAll(".fd").forEach(function(b){b.onclick=function(){OUT.push("微信小程序·打开了 "+b.dataset.n);sync();toast("已记录到回复区")}});
}
function wallet(){
shell({title:"钱包",hb:"#ededed",hf:"#111",bg:"#f2f2f7",dark:0,back:function(){chats("wx")},backTxt:"我",body:'<div class="gp"><small>零钱</small><div style="font-size:1.6rem;font-weight:700">¥'+esc(D.balance)+'</div></div><div class="gp"><small>给联系人转账</small><select id="ws" class="si2">'+(D.contacts||[]).map(function(c){return '<option>'+esc(c.name)+'</option>'}).join("")+'</select><input id="wa" class="si2" placeholder="金额，如 200"><button class="sb2" id="wk" style="width:100%;margin-top:10px">转账</button></div><div class="gp" style="padding:0"><small style="padding:12px 14px 0">零钱账单</small>'+bills("微信")+'</div>'});
$("wk").onclick=function(){var a=$("wa").value.trim(),nm=$("ws").value;if(!nm||!/^\d+(\.\d+)?$/.test(a)){toast("请选择联系人并填写金额");return}if(!pay("wx",a,"转账给 "+nm))return;sendTo("wx",nm,"[转账]"+a);toast("已转账给 "+nm);wallet()};
}
var SQ=0,SC=["city","night","sunset","sea","mountain","garden","food","portrait","indoor"];
function kindOf(t){var m=[["sunset",/日落|夕阳|黄昏|晚霞|日出/],["night",/夜|月|星|晚|灯/],["sea",/海|湖|水|河|江|沙滩/],["mountain",/山|雪|森林|野外|徒步/],["garden",/花|树|草|公园|园/],["food",/吃|饭|菜|咖啡|蛋糕|餐|火锅|酒|茶|美食/],["portrait",/自拍|人|脸|合影|笑|她|他/],["indoor",/房|屋|家|沙发|桌|办公|酒店|化妆|后台/]];for(var i=0;i<m.length;i++)if(m[i][1].test(t||""))return m[i][0];return "city"}
function scene(k){
SQ++;var g="g"+SQ,h="",i,j;
function G(a,b){return '<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><rect width="300" height="300" fill="url(#'+g+')"/>'}
function R(x,y,w,t,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+t+'" fill="'+c+'"/>'}
function C(x,y,r,c,o){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"'+(o?' opacity="'+o+'"':'')+'/>'}
function PA(d,c,o){return '<path d="'+d+'" fill="'+c+'"'+(o?' opacity="'+o+'"':'')+'/>'}
if(k==="city"||k==="night"){var nt=k==="night";h=G(nt?"#05061a":"#8ec5ff",nt?"#2d3470":"#eaf4ff");
if(nt){for(i=0;i<30;i++)h+=C((i*83)%300,(i*47)%150,1.2,"#fff",.8);h+=C(235,55,22,"#fff6c8")+C(245,50,20,"#1a1e4d")}else h+=C(235,55,24,"#fff4b8")+'<ellipse cx="80" cy="70" rx="40" ry="12" fill="#fff" opacity=".8"/>';
for(i=0;i<8;i++){var ht=90+((i*53)%120),x=i*38;h+=R(x,300-ht,34,ht,nt?"#0c0f2b":["#5b6b8c","#6f7fa3","#4a5a7a"][i%3]);for(j=0;j<ht/22-1;j++)h+=R(x+6,300-ht+8+j*20,6,8,nt?"#ffd76a":"#cfe3ff")+R(x+20,300-ht+8+j*20,6,8,nt?((i+j)%3?"#ffd76a":"#1d2250"):"#cfe3ff")}}
else if(k==="sunset"){h=G("#ff7a5c","#ffd29d")+C(150,190,48,"#fff1b8")+PA("M0 230 Q80 190 150 225 T300 215 V300 H0Z","#4a2c5e")+PA("M0 260 Q90 235 170 258 T300 250 V300 H0Z","#2d1a3d")}
else if(k==="sea"){h=G("#9bd3ff","#eaf6ff")+C(70,60,24,"#fff3b0")+R(0,150,300,150,"#2f7fc9");for(i=0;i<6;i++)h+='<path d="M0 '+(170+i*22)+' q37 -10 75 0 t75 0 t75 0 t75 0" stroke="#fff" fill="none" opacity=".5" stroke-width="2"/>'}
else if(k==="mountain"){h=G("#a7d8ff","#f2fbff")+C(240,55,20,"#fff6c0")+PA("M-10 220 L80 90 L150 200 L210 110 L310 230 V300 H-10Z","#7d93b8")+PA("M80 90 L62 125 L80 115 L96 128Z","#fff")+PA("M0 250 L70 170 L140 250 L200 190 L300 260 V300 H0Z","#3f7f5a")}
else if(k==="garden"){h=G("#bfe6ff","#eaf8e0")+R(0,190,300,110,"#6cc070")+R(214,120,12,80,"#8b5a2b")+C(220,105,46,"#3f9d55");for(i=0;i<14;i++){var fx=(i*53)%280+10,fy=215+((i*31)%70);h+=C(fx,fy,6,["#ff6b81","#ffd166","#fff","#c77dff"][i%4])+C(fx,fy,2.5,"#ffb703")}}
else if(k==="food"){h=R(0,0,300,300,"#c8905a");for(i=0;i<6;i++)h+=R(0,i*50,300,2,"#b57a45");h+=C(150,155,100,"#fff")+C(150,155,78,"#f4f0ea")+C(125,140,26,"#e76f51")+C(172,150,24,"#90be6d")+C(150,188,22,"#f9c74f")+C(182,118,14,"#e63946")+'<path d="M120 50 q10 -14 0 -28 M150 50 q10 -14 0 -28 M180 50 q10 -14 0 -28" stroke="#fff" fill="none" opacity=".6" stroke-width="3"/>'}
else if(k==="portrait"){h=G("#ffd9e4","#ffe9d6");for(i=0;i<9;i++)h+=C((i*97)%300,(i*61)%260,14+(i*7)%18,"#fff",.35);h+='<ellipse cx="150" cy="320" rx="110" ry="90" fill="#6d5acf"/>'+R(138,215,24,40,"#f1c8a6")+C(150,165,52,"#f6d3b3")+PA("M98 165 Q98 100 150 100 Q205 100 202 165 Q190 125 150 128 Q112 125 98 165Z","#3b2a2a")+C(133,170,3,"#333")+C(167,170,3,"#333")+'<path d="M135 192 Q150 205 165 192" stroke="#c9605f" fill="none" stroke-width="3"/>'}
else{h=R(0,0,300,300,"#f0e4d3")+R(0,230,300,70,"#b88a5b")+R(170,50,100,110,"#cfe8ff")+'<path d="M170 105 H270 M220 50 V160" stroke="#fff" stroke-width="4"/>'+R(30,170,150,70,"#7a8fb5")+R(20,190,30,50,"#6a7ea5")+R(255,175,4,60,"#555")+C(257,168,16,"#ffe08a")+C(60,255,16,"#4c9a62")+R(54,262,12,24,"#a86b3c")}
return '<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">'+h+'</svg>'}
function skind(x){return SC.indexOf(x.scene)>=0?x.scene:kindOf(x.cap)}
function photoView(x,back,bt){
var opt=(D.contacts||[]).map(function(c){return '<option>'+esc(c.name)+'</option>'}).join("");
shell({title:"",hb:"#000",hf:"#fff",bg:"#000",dark:1,back:back,backTxt:bt,body:'<div style="aspect-ratio:1;position:relative">'+pimg(x)+'<div class="wm">'+esc(x.time||D.time)+' · '+esc(x.loc||D.city)+'</div></div><div style="color:#ddd;padding:14px 16px;font-size:.88rem;line-height:1.6">'+esc(x.cap)+'</div>'+(opt?'<div style="padding:0 16px 16px;display:flex;gap:8px"><select id="pto" class="si2" style="flex:1;margin:0">'+opt+'</select><button class="sb2" id="pts">发到微信</button></div>':'')});
if(opt)$("pts").onclick=function(){var nm=$("pto").value;sendTo("wx",nm,"[图片]"+x.cap);toast("已发给 "+nm)};
}
function cam(){
var KS=[["auto","自动"],["city","城市"],["night","夜景"],["sunset","日落"],["sea","海边"],["mountain","山野"],["garden","花园"],["food","美食"],["portrait","人像"],["indoor","室内"]],cur="auto",lastP=null;
function kd(){return cur==="auto"?kindOf($("ci").value):cur}
function pv(){$("vfs").innerHTML=scene(kd())}
shell({title:"相机",hb:"#000",hf:"#fff",bg:"#000",dark:1,body:'<div class="vf"><div id="vfs" style="position:absolute;inset:0"></div><span class="vt">'+esc(D.city)+' · '+esc(D.time)+'</span><i class="fc"></i><div class="fl" id="fl"></div></div><div class="chips" id="chp">'+KS.map(function(x){return '<button data-k="'+x[0]+'"'+(x[0]==="auto"?' class="on"':'')+'>'+x[1]+'</button>'}).join("")+'</div><div style="padding:4px 18px"><input id="ci" class="si" placeholder="这张照片拍的是什么？" autocomplete="off"></div><div class="shr"><button class="th2" id="tb2"></button><button class="shut" id="sh"></button><label class="th2" style="display:flex;align-items:center;justify-content:center;color:#fff;font-size:.62rem;text-align:center">真实<br>相机<input type="file" accept="image/*" capture="environment" id="fi" style="display:none"></label></div>'});
pv();
A.querySelectorAll("#chp button").forEach(function(b){b.onclick=function(){cur=b.dataset.k;A.querySelectorAll("#chp button").forEach(function(x){x.className=""});b.className="on";pv()}});
$("ci").oninput=function(){if(cur==="auto")pv()};
$("sh").onclick=function(){var v=$("ci").value.trim();if(!v){toast("先写下拍摄内容");return}
var f=$("fl");f.style.opacity=1;setTimeout(function(){f.style.opacity=0},120);
lastP={cap:v,scene:kd(),time:D.time,loc:D.city};(D.photos=D.photos||[]).unshift(lastP);OUT.push("相机·拍了一张照片："+v);sync();$("ci").value="";$("tb2").innerHTML=pimg(lastP);toast("已保存到相册")};
$("tb2").onclick=function(){if(lastP)photoView(lastP,cam,"相机")};
$("fi").onchange=function(){var f=this.files[0];if(!f)return;var v=$("ci").value.trim()||"一张照片";loadImg(f,function(u){lastP={cap:v,src:u,time:D.time,loc:D.city};(D.photos=D.photos||[]).unshift(lastP);OUT.push("相机·拍了一张照片："+v);sync();$("ci").value="";$("tb2").innerHTML=pimg(lastP);toast("已保存到相册")})};
}
function mapApp(){
var L=D.places||[];
var pins=L.map(function(p,i){return '<i class="pin" style="left:'+(14+((i*37)%70))+'%;top:'+(10+((i*53)%62))+'%">📍</i>'}).join("");
shell({title:"高德地图",hb:"#2e7cf6",hf:"#fff",bg:"#fff",dark:1,body:'<div class="mp"><i class="me"></i>'+pins+'<span class="mc">'+esc(D.city)+'</span></div><div style="padding:10px 14px;display:flex;gap:8px"><input id="mq" class="si" style="color:#111;background:#f2f2f7;border:0" placeholder="搜索地点" autocomplete="off"><button class="sb2" id="mk" style="background:#0a84ff">搜索</button></div><div id="ml"></div>'});
function list(q){
var R=L.filter(function(p){return !q||(p.name+p.addr).indexOf(q)>=0});
var h=R.map(function(p){return '<button class="nt" data-n="'+esc(p.name)+'"><b>📍 '+esc(p.name)+'</b><span>'+esc(p.addr)+' · '+esc(p.dist)+'</span></button>'}).join("");
if(q&&!R.length)h='<button class="nt" data-n="'+esc(q)+'"><b>📍 前往「'+esc(q)+'」</b><span>未收录的地点 · 点击出发</span></button>';
$("ml").innerHTML=h||'<div class="empty">暂无常去地点，搜索一个吧</div>';
A.querySelectorAll("#ml .nt").forEach(function(b){b.onclick=function(){OUT.push("高德地图·前往 "+b.dataset.n);sync();toast("已设为目的地，已记录到回复区")}});
}
list("");$("mk").onclick=function(){list($("mq").value.trim())};
}
function music(lab,hb){
lab=lab||"音乐";hb=hb||"#fff";
var L=D.songs=D.songs||[],ci=0,pl=0,ps=0,cl=["#f43f5e","#6366f1","#f59e0b","#10b981","#0ea5e9","#a855f7"];
function ui(){var x=L[ci]||{title:"暂无歌曲",artist:"在下方添加",color:"#555"};$("mc").style.background=x.color;$("mn").textContent=x.title;$("ma").textContent=x.artist;$("mp").textContent=pl?"⏸":"▶";$("mf").style.width=ps+"%";A.querySelectorAll(".sg").forEach(function(e,i){e.style.color=i===ci?"#e11d48":"#111"})}
function pick(i){if(!L.length)return;ci=(i+L.length)%L.length;ps=0;pl=1;OUT.push(lab+"·正在听《"+L[ci].title+"》"+(L[ci].artist?" - "+L[ci].artist:""));sync();ui();islandShow("正在播放",L[ci].title)}
function lst(){$("sl").innerHTML=L.map(function(x,i){return '<button class="nt sg" data-i="'+i+'"><b>'+esc(x.title)+'</b><span>'+esc(x.artist)+'</span></button>'}).join("")||'<div class="empty">还没有歌曲，在下方添加</div>';
A.querySelectorAll(".sg").forEach(function(b){b.onclick=function(){pick(+b.dataset.i)}})}
shell({title:lab,hb:hb,hf:hb==="#fff"?"#111":"#fff",bg:"#f2f2f7",dark:hb==="#fff"?0:1,body:'<div class="cv" id="mc"></div><div style="text-align:center"><b id="mn" style="font-size:1.1rem"></b><div id="ma" style="color:#8e8e93;font-size:.85rem;margin-top:3px"></div></div><div class="pg"><i id="mf"></i></div><div class="ctl"><button id="pv">⏮</button><button id="mp" class="big"></button><button id="nx">⏭</button></div><div id="sl"></div><div class="gp" style="margin-top:14px"><small>添加歌曲</small><input id="at" class="si2" placeholder="歌名" autocomplete="off"><input id="aa" class="si2" placeholder="歌手" autocomplete="off"><button class="sb2" id="ad" style="width:100%;margin-top:10px">添加到歌单</button></div>'});
$("mp").onclick=function(){if(!L.length){toast("先添加一首歌");return}if(!pl&&ps===0)pick(ci);else{pl=pl?0:1;ui()}};
$("pv").onclick=function(){pick(ci-1)};$("nx").onclick=function(){pick(ci+1)};
$("ad").onclick=function(){var t=$("at").value.trim(),a=$("aa").value.trim();if(!t){toast("请填写歌名");return}
L.push({title:t,artist:a,color:cl[L.length%6]});OUT.push(lab+"·添加了歌曲《"+t+"》"+(a?" - "+a:""));sync();$("at").value="";$("aa").value="";lst();ui();toast("已添加到歌单")};
mt=setInterval(function(){if(pl){ps+=2;if(ps>=100)pick(ci+1);else if($("mf"))$("mf").style.width=ps+"%"}},1000);
lst();ui();
}
function web(){
var L=D.pages||[];
shell({title:"浏览器",hb:"#fff",hf:"#111",bg:"#fff",dark:0,body:'<div style="padding:10px 14px;display:flex;gap:8px"><input id="wq" class="si" style="color:#111;background:#f2f2f7;border:0" placeholder="搜索或输入网址" autocomplete="off"><button class="sb2" id="wk2" style="background:#0a84ff">搜索</button></div><div id="wl"></div>'});
function show(q){
var R=L.filter(function(p){return !q||(p.title+p.summary+p.site).indexOf(q)>=0});
var h=R.map(function(p){return '<button class="nt" data-t="'+esc(p.title)+'"><b>'+esc(p.title)+'</b><span>'+esc(p.site)+'</span></button>'}).join("");
if(q&&!R.length)h='<div class="empty">没有找到相关内容<br>已把搜索「'+esc(q)+'」同步到回复区，发出后下一段正文会给出结果</div>';
$("wl").innerHTML=h||'<div class="empty">暂无内容</div>';
A.querySelectorAll("#wl .nt").forEach(function(b){b.onclick=function(){var p=L.filter(function(x){return x.title===b.dataset.t})[0];reader(p,web,"浏览器","浏览器")}});
}
show("");$("wk2").onclick=function(){var q=$("wq").value.trim();if(!q){show("");return}OUT.push("浏览器·搜索了「"+q+"」");sync();show(q)};
}
var CART={},THM={tb:{n:"淘宝",c:"#ff5000",k:"taobao"},jd:{n:"京东",c:"#e1251b",k:"jd"},mt:{n:"美团外卖",c:"#ffd100",f:"#111"},el:{n:"饿了么",c:"#0a95ff"}};
function ords(L){return L.map(function(o){return '<div class="nt"><b>'+esc(o.title)+'</b><span>'+esc(o.time)+' · ¥'+esc(o.price)+' · '+esc(o.status)+(o.p?' · 待同步':'')+'</span></div>'}).join("")||'<div class="empty">暂无订单</div>'}
function ofApp(lab){return (D.orders||[]).filter(function(o){return o.app===lab})}
function place(lab,title,price){if(!pay("zfb",price,lab+"·"+title))return 0;(D.orders=D.orders||[]).unshift({app:lab,title:title,price:price,time:D.time,status:"待处理",p:1});OUT.push(lab+"·下单："+title+" ¥"+price);sync();return 1}
function ft(L,cur,ac){return '<div class="tabs" id="ft">'+L.map(function(x){return '<button data-t="'+x[0]+'"'+(x[0]===cur?' class="on" style="color:'+ac+'"':'')+'>'+x[1]+'</button>'}).join("")+'</div>'}
function ftb(fn){A.querySelectorAll("#ft button").forEach(function(b){b.onclick=function(){fn(b.dataset.t)}})}
function shop(id,tab){
var t=THM[id],L=D[t.k]=D[t.k]||[],ct=CART[id]=CART[id]||[],body;tab=tab||"home";
if(tab==="home")body=L.map(function(x,i){return '<div class="nt"><b>'+esc(x.name)+'</b><span>'+esc(x.shop)+' · '+esc(x.desc)+'</span><div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center"><b style="color:'+t.c+'">¥'+esc(x.price)+'</b><span><button class="sb2 ad" data-i="'+i+'" style="background:#f2f2f7;color:#111;padding:6px 12px">加购</button> <button class="sb2 by" data-i="'+i+'" style="background:'+t.c+';padding:6px 12px">购买</button></span></div></div>'}).join("")||'<div class="empty">暂无商品</div>';
else if(tab==="cart"){var tot=0;ct.forEach(function(x){tot+=parseFloat(x.price)||0});body=(ct.map(function(x){return '<div class="nt"><b>'+esc(x.name)+'</b><span>¥'+esc(x.price)+'</span></div>'}).join("")||'<div class="empty">购物车是空的</div>')+(ct.length?'<div class="gp" style="margin-top:12px"><small>合计</small><div style="font-size:1.2rem;font-weight:700">¥'+tot.toFixed(2)+'</div><button class="sb2" id="ck" style="width:100%;margin-top:10px;background:'+t.c+'">结算</button></div>':'')}
else body=ords(ofApp(t.n));
shell({title:t.n,hb:t.c,hf:t.f||"#fff",bg:"#f5f5f5",dark:t.f?0:1,body:body,foot:ft([["home","首页"],["cart","购物车("+ct.length+")"],["ord","订单"]],tab,t.c)});
ftb(function(x){shop(id,x)});
A.querySelectorAll(".ad").forEach(function(b){b.onclick=function(){ct.push(L[+b.dataset.i]);$("ft").children[1].textContent="购物车("+ct.length+")";toast("已加入购物车")}});
A.querySelectorAll(".by").forEach(function(b){b.onclick=function(){var x=L[+b.dataset.i];if(place(t.n,x.name,x.price))toast("下单成功，已记录到回复区")}});
if($("ck"))$("ck").onclick=function(){ct.forEach(function(x){place(t.n,x.name,x.price)});CART[id]=[];toast("已结算");shop(id,"ord")};
}
function food(id,tab,si){
var t=THM[id],L=D.food||[];tab=tab||"home";
if(tab==="shop"){
var sp=L[si],q={},sel={tot:0,tx:[]},ds=sp.dishes||[];
shell({title:esc(sp.shop),hb:t.c,hf:t.f||"#fff",bg:"#f5f5f5",dark:t.f?0:1,back:function(){food(id)},backTxt:t.n,body:'<div id="dl"></div>',foot:'<div class="bar2"><span id="tt"></span><button class="sb2" id="od" style="background:'+t.c+';color:'+(t.f||"#fff")+'">去下单</button></div>'});
function dr(){sel={tot:0,tx:[]};$("dl").innerHTML=ds.map(function(d,i){var c=q[i]||0,p=parseFloat(d[1])||0;if(c){sel.tot+=c*p;sel.tx.push(d[0]+"×"+c)}
return '<div class="nt" style="display:flex;justify-content:space-between;align-items:center"><div><b>'+esc(d[0])+'</b><span>¥'+esc(d[1])+'</span></div><div><button class="qb" data-i="'+i+'" data-s="-1">−</button> '+c+' <button class="qb" data-i="'+i+'" data-s="1">+</button></div></div>'}).join("")||'<div class="empty">暂无菜品</div>';
$("tt").textContent="合计 ¥"+sel.tot.toFixed(2);
A.querySelectorAll(".qb").forEach(function(b){b.onclick=function(){var i=+b.dataset.i;q[i]=Math.max(0,(q[i]||0)+(+b.dataset.s));dr()}})}
dr();
$("od").onclick=function(){if(!sel.tx.length){toast("请先选餐");return}if(place(t.n,sp.shop+" "+sel.tx.join("、"),sel.tot.toFixed(2)))toast("下单成功，已记录到回复区")};
return}
var body=tab==="ord"?ords(ofApp(t.n)):(L.map(function(x,i){return '<button class="nt" data-i="'+i+'"><b>'+esc(x.shop)+'</b><span>评分 '+esc(x.rating)+' · '+esc(x.dist)+'</span></button>'}).join("")||'<div class="empty">附近暂无店铺</div>');
shell({title:t.n,hb:t.c,hf:t.f||"#fff",bg:"#f5f5f5",dark:t.f?0:1,body:body,foot:ft([["home","附近商家"],["ord","订单"]],tab,t.c)});
ftb(function(x){food(id,x)});
A.querySelectorAll(".nt[data-i]").forEach(function(b){b.onclick=function(){food(id,"shop",+b.dataset.i)}});
}
function zfb(){
var o=(D.contacts||[]).map(function(c){return '<option>'+esc(c.name)+'</option>'}).join("");
shell({title:"支付宝",hb:"#1677ff",hf:"#fff",bg:"#f2f2f7",dark:1,body:'<div class="gp" style="background:#1677ff;color:#fff"><small style="color:#cfe3ff">账户余额</small><div style="font-size:1.7rem;font-weight:700">¥'+esc(D.alipay)+'</div></div><div class="gp"><small>转账</small><select id="zs" class="si2">'+o+'</select><input id="za" class="si2" placeholder="金额，如 200" autocomplete="off"><button class="sb2" id="zk" style="width:100%;margin-top:10px;background:#1677ff">确认转账</button></div><div class="gp" style="padding:0"><small style="padding:12px 14px 0">最近账单</small>'+bills("支付宝")+'</div>'});
$("zk").onclick=function(){var a=$("za").value.trim(),nm=$("zs").value;if(!nm||!/^\d+(\.\d+)?$/.test(a)){toast("请选择联系人并填写金额");return}if(!pay("zfb",a,"转账给 "+nm))return;OUT.push("支付宝·转账给 "+nm+"：¥"+a);sync();toast("已转账，已记录到回复区");zfb()};
}
function mail(app){
var lab=app==="ol"?"Outlook":"QQ邮箱",ac=app==="ol"?"#0f6cbd":"#2f8bf5",L=(D.mails=D.mails||[]).filter(function(m){return m.app===app});
var rows=L.map(function(m,i){return '<button class="nt" data-i="'+i+'">'+(n(m.unread)?'<span class="dot" style="display:inline-block;margin-right:6px"></span>':'')+'<b style="display:inline">'+esc(m.from)+'</b><span style="float:right">'+esc(m.time)+'</span><b style="margin-top:3px">'+esc(m.subject)+'</b><span>'+esc(String(m.body).slice(0,30))+'</span></button>'}).join("")||'<div class="empty">收件箱是空的</div>';
shell({title:lab,hb:ac,hf:"#fff",bg:"#fff",dark:1,body:rows,foot:'<div class="in"><button class="sb2" id="cm" style="width:100%;background:'+ac+'">写邮件</button></div>'});
A.querySelectorAll(".nt").forEach(function(b){b.onclick=function(){var m=L[+b.dataset.i];m.unread=0;
shell({title:"",hb:ac,hf:"#fff",dark:1,bg:"#fff",back:function(){mail(app)},backTxt:"收件箱",body:'<div class="nbody"><b style="font-size:1.1rem">'+esc(m.subject)+'</b><br><span style="color:#999;font-size:.75rem">'+esc(m.from)+' · '+esc(m.time)+'</span><br><br>'+esc(m.body)+'</div>',foot:'<div class="in"><input id="rp" placeholder="回复…" autocomplete="off"><button id="rs" style="background:'+ac+'">发送</button></div>'});
$("rs").onclick=function(){var v=$("rp").value.trim();if(!v)return;OUT.push(lab+"·回复 "+m.from+"《"+m.subject+"》："+v);sync();$("rp").value="";toast("已发送，已记录到回复区")}}});
$("cm").onclick=function(){var o=(D.contacts||[]).map(function(c){return '<option>'+esc(c.name)+'</option>'}).join("");
shell({title:"写邮件",hb:ac,hf:"#fff",dark:1,bg:"#fff",back:function(){mail(app)},backTxt:"收件箱",body:'<div style="padding:14px"><select id="mto" class="si2">'+o+'</select><input id="msj" class="si2" placeholder="主题" autocomplete="off"><textarea id="mbd" class="si2" rows="6" placeholder="正文"></textarea><button class="sb2" id="msd" style="width:100%;margin-top:10px;background:'+ac+'">发送</button></div>'});
$("msd").onclick=function(){var to=$("mto").value,sj=$("msj").value.trim(),bd=$("mbd").value.trim();if(!sj&&!bd){toast("请填写内容");return}OUT.push(lab+"·发送邮件给 "+to+"《"+(sj||"无主题")+"》："+bd);sync();toast("已发送，已记录到回复区")}};
}
var NV={t:"雾港来信",a:"林舟",intro:"二十年前沉没的渡轮，今夜寄来了一封迟到的信。",pos:0,ch:[
["第一章 旧信","　　雾是从傍晚开始漫上来的。\n\n　　苏晚收起书摊的时候，港口的灯已经一盏一盏模糊下去，像被人用拇指揉开的墨点。她在雾港卖了十一年旧书，从没见过邮差在这个时辰出现。\n\n　　可那个人确实站在她的摊位前，雨衣帽檐压得很低，递来一只泛黄的信封。\n\n　　“苏晚小姐？”\n\n　　“是我。”\n\n　　“二十年前寄出的，今天才到。”邮差说完便转身走进雾里，脚步声很快被潮声吞没。\n\n　　信封上的邮戳是一九九九年的秋天，字迹却让苏晚的指尖微微发颤——那是父亲的笔迹。父亲就是在那一年随渡轮“海燕号”出海，再没有回来。\n\n　　她站了很久，直到雾气打湿了信封的边角，才撕开封口。信纸上只有一行字：\n\n　　“晚晚，如果你读到这封信，请去灯塔下，数第七块石板。”"],
["第二章 第七块石板","　　灯塔就在港口尽头，已经废弃多年。苏晚踩着湿滑的石阶往上走，数到第七块石板时，鞋底传来一声空响。\n\n　　她蹲下身，用随身的小刀撬开石缝，底下藏着一只生锈的铁盒。盒里躺着一把铜钥匙，和一张被油纸包得严严实实的海图。\n\n　　海图上画着一座从未见过的小岛，岛名只有三个字：回声屿。\n\n　　“你终于来了。”\n\n　　身后忽然有人说话。苏晚猛地回头，看见守塔的陈伯提着马灯站在雾里，白发被潮气打得贴在额前。\n\n　　“二十年前，你父亲也是在这里把盒子交给我的。”陈伯说，“他让我等一个人，等到雾港起大雾的那一天。”\n\n　　“那天的渡轮，真的是遇上了风暴吗？”\n\n　　陈伯沉默了很久，才低声说：“海燕号沉得太干净了。干净得，不像是意外。”"],
["第三章 回声屿","　　三天后，苏晚租下一条旧渔船，按海图的方向驶进了浓雾。\n\n　　罗盘在半途失灵，四周只剩水声。就在她几乎要放弃的时候，雾深处传来一声悠长的钟响，一下，又一下，像是在回应她的船桨。\n\n　　小岛就这样从雾里浮了出来。\n\n　　岸边的沙地上没有脚印，只有一间孤零零的木屋，窗里亮着灯。苏晚握紧铜钥匙，推开了门。\n\n　　屋里很干净，桌上的茶还冒着热气。茶杯旁放着一只白色信封，上面写着她的名字，墨迹尚未干透。\n\n　　她拆开信，指尖忽然冰凉——落款日期，是昨天。\n\n　　“晚晚，别回头。有人一直在等你，也有人一直在跟着你。”\n\n　　身后，门轴轻轻响了一声。"]
]};
function fq(){
var L=D.novels||[];
var rows='<button class="nt" id="nv0"><b>《'+NV.t+'》· 原创连载</b><span>'+NV.a+' · 已读到第'+(NV.pos+1)+'章 · 共3章</span></button>'+L.map(function(x,i){return '<button class="nt" data-i="'+i+'"><b>'+esc(x.title)+'</b><span>'+esc(x.author)+' · '+esc(String(x.summary).slice(0,28))+'</span></button>'}).join("");
shell({title:"番茄小说",hb:"#ff5a36",hf:"#fff",dark:1,bg:"#fff",body:'<div style="padding:10px 14px;font-size:.78rem;color:#8e8e93">我的书架</div>'+rows});
$("nv0").onclick=nvIntro;
A.querySelectorAll(".nt[data-i]").forEach(function(b){b.onclick=function(){var x=L[+b.dataset.i];reader({title:x.title,site:x.author,summary:x.summary+"\n\n"+x.text},fq,"书架","番茄小说")}});
}
function nvIntro(){
shell({title:"《"+NV.t+"》",hb:"#ff5a36",hf:"#fff",dark:1,bg:"#fff",back:fq,backTxt:"书架",body:'<div class="gp" style="margin-top:12px"><b style="font-size:1.1rem">《'+NV.t+'》</b><div style="color:#8e8e93;font-size:.78rem;margin:4px 0 8px">'+NV.a+' · 悬疑 · 原创连载</div><div style="font-size:.88rem;line-height:1.6">'+NV.intro+'</div><button class="sb2" id="nvc" style="width:100%;margin-top:12px;background:#ff5a36">继续阅读（第'+(NV.pos+1)+'章）</button></div><div class="gp" style="padding:0"><small style="padding:12px 14px 0">目录</small>'+NV.ch.map(function(c,i){return '<button class="nt" data-c="'+i+'"><b>'+c[0]+'</b></button>'}).join("")+'</div>'});
$("nvc").onclick=function(){nvRead(NV.pos)};
A.querySelectorAll(".nt[data-c]").forEach(function(b){b.onclick=function(){nvRead(+b.dataset.c)}});
}
function nvRead(i){
NV.pos=i;OUT.push("番茄小说·阅读了《"+NV.t+"》"+NV.ch[i][0]);sync();
shell({title:NV.ch[i][0],hb:"#f6ead2",hf:"#5b4636",dark:0,bg:"#fbf3e4",back:nvIntro,backTxt:"目录",body:'<div class="nbody" style="color:#3a2e22;font-size:.95rem;line-height:1.9">'+esc(NV.ch[i][1])+'</div>',foot:'<div class="tabs" style="background:#f6ead2"><button id="pp">上一章</button><button id="mm">目录</button><button id="nn">下一章</button></div>'});
$("pp").onclick=function(){if(i>0)nvRead(i-1);else toast("已经是第一章")};
$("mm").onclick=nvIntro;
$("nn").onclick=function(){if(i<NV.ch.length-1)nvRead(i+1);else toast("已读到最新章，后续连载中")};
}
FN={mt:function(){food("mt")},el:function(){food("el")},tb:function(){shop("tb")},jd:function(){shop("jd")},zfb:zfb,
xhs:function(){moments("xhs")},dy:function(){moments("dy")},bili:function(){moments("bili")},wb:function(){moments("wb")},
wy:function(){music("网易云音乐","#e60026")},qm:function(){music("QQ音乐","#31c27c")},gd:mapApp,
qmail:function(){mail("qq")},ol:function(){mail("ol")},fq:fq,cam:cam,pic:pics,cal:cal,wea:wea,calc:calc,clock:clk,rem:rem,health:health,files:files,store:store,nt:notes,ct:ctApp,web:web,set:setApp};
rdock();
var AIR=0,DND=0,HELD=[],isT,GOT={};
function islandShow(t,x){var i=document.querySelector(".island");$("isl").innerHTML='<b>'+esc(t)+'</b>&nbsp;'+esc(x);i.classList.add("ex");clearTimeout(isT);isT=setTimeout(function(){i.classList.remove("ex")},3200)}
function calc(){
var cur="0",acc=null,op=null,fresh=1;
var K=[["AC","g"],["±","g"],["%","g"],["÷","o"],["7",""],["8",""],["9",""],["×","o"],["4",""],["5",""],["6",""],["−","o"],["1",""],["2",""],["3",""],["+","o"],["0","z"],[".",""],["=","o"]];
shell({title:"计算器",hb:"#000",hf:"#fff",bg:"#000",dark:1,body:'<div id="cd" style="color:#fff;font-size:3rem;text-align:right;padding:30px 20px 10px;font-weight:300;word-break:break-all;min-height:100px">0</div><div class="kp">'+K.map(function(k){return '<button class="kb '+k[1]+'" data-k="'+k[0]+'">'+k[0]+'</button>'}).join("")+'</div>'});
function show(){$("cd").textContent=cur}
function run(){var a=parseFloat(acc),b=parseFloat(cur),r=b;if(op==="+")r=a+b;else if(op==="−")r=a-b;else if(op==="×")r=a*b;else if(op==="÷")r=b===0?NaN:a/b;cur=isNaN(r)?"错误":String(+r.toFixed(8))}
A.querySelectorAll(".kb").forEach(function(b){b.onclick=function(){var k=b.dataset.k;
if(/\d/.test(k)){cur=(fresh||cur==="0"||cur==="错误")?k:cur+k;fresh=0}
else if(k==="."){if(fresh){cur="0.";fresh=0}else if(cur.indexOf(".")<0)cur+="."}
else if(k==="AC"){cur="0";acc=null;op=null;fresh=1}
else if(k==="±"){cur=String(-parseFloat(cur)||0)}
else if(k==="%"){cur=String(parseFloat(cur)/100)}
else if(k==="="){if(op!==null&&acc!==null){run();op=null;acc=null;fresh=1}}
else{if(op!==null&&!fresh){run()}acc=cur;op=k;fresh=1}
show()}});
}
function clk(tab){
tab=tab||"alarm";var L=D.alarms=D.alarms||[],body="";
if(tab==="alarm"){
body=L.map(function(x,i){var on=n(x.on);return '<div class="r" data-i="'+i+'" style="cursor:pointer"><div class="rm"><div style="font-size:1.8rem;font-weight:300;color:'+(on?'#111':'#aaa')+'">'+esc(x.time)+'</div><div class="rp">'+esc(x.label)+(x.p?' · 待同步':'')+'</div></div><span class="tg'+(on?' on':'')+'"></span></div>'}).join("")||'<div class="empty">暂无闹钟</div>';
body+='<div class="gp" style="margin-top:12px"><small>添加闹钟</small><input id="at1" class="si2" placeholder="时间，如 07:30" autocomplete="off"><input id="al1" class="si2" placeholder="标签，如 起床" autocomplete="off"><button class="sb2" id="aa1" style="width:100%;margin-top:10px;background:#ff9f0a">添加</button></div>';
}else if(tab==="timer"){
body='<div class="gp" style="margin-top:14px;text-align:center"><div id="tm1" style="font-size:3rem;font-weight:200">00:00</div><input id="tn" class="si2" placeholder="分钟数，如 10" inputmode="numeric" autocomplete="off"><button class="sb2" id="ts" style="width:100%;margin-top:10px;background:#ff9f0a">开始</button></div>';
}else{
body='<div class="gp" style="margin-top:14px;text-align:center"><div id="sw1" style="font-size:3rem;font-weight:200">00:00.0</div><div style="display:flex;gap:10px;margin-top:10px"><button class="sb2" id="s1" style="flex:1;background:#34c759">开始</button><button class="sb2" id="s2" style="flex:1;background:#8e8e93">重置</button></div></div>';
}
shell({title:"时钟",hb:"#f7f7f7",hf:"#ff9f0a",bg:"#fff",dark:0,body:body,foot:ft([["alarm","闹钟"],["timer","计时器"],["sw","秒表"]],tab,"#ff9f0a")});
ftb(function(x){clk(x)});
if(tab==="alarm"){
A.querySelectorAll(".r[data-i]").forEach(function(r){r.onclick=function(){var x=L[+r.dataset.i];x.on=n(x.on)?0:1;OUT.push("时钟·"+(x.on?"开启":"关闭")+"了闹钟 "+x.time+(x.label?"（"+x.label+"）":""));sync();clk("alarm")}});
$("aa1").onclick=function(){var t=$("at1").value.trim();if(!t){toast("请填写时间");return}L.push({time:t,label:$("al1").value.trim(),on:1,p:1});OUT.push("时钟·添加了闹钟 "+t+($("al1").value.trim()?"（"+$("al1").value.trim()+"）":""));sync();clk("alarm")};
}else if(tab==="timer"){
$("ts").onclick=function(){var m=parseFloat($("tn").value);if(!(m>0)){toast("请输入分钟数");return}var s=Math.round(m*60);OUT.push("时钟·设置了 "+m+" 分钟计时器");sync();islandShow("计时器",m+" 分钟");clearInterval(mt);
mt=setInterval(function(){s--;$("tm1")&&0;var e=$("tm1");if(e)e.textContent=("0"+Math.floor(s/60)).slice(-2)+":"+("0"+s%60).slice(-2);if(s<=0){clearInterval(mt);islandShow("计时结束","");toast("计时结束")}},1000);$("tm1").textContent=("0"+Math.floor(s/60)).slice(-2)+":"+("0"+s%60).slice(-2)};
}else{
var t0=0,acc2=0,run=0;
function fmt(ms){var s=ms/1000;return ("0"+Math.floor(s/60)).slice(-2)+":"+("0"+Math.floor(s%60)).slice(-2)+"."+Math.floor(ms%1000/100)}
$("s1").onclick=function(){if(!run){run=1;t0=Date.now();this.textContent="停止";clearInterval(mt);mt=setInterval(function(){var e=$("sw1");if(e)e.textContent=fmt(acc2+Date.now()-t0)},100)}else{run=0;acc2+=Date.now()-t0;clearInterval(mt);this.textContent="开始"}};
$("s2").onclick=function(){run=0;acc2=0;clearInterval(mt);$("sw1").textContent="00:00.0";$("s1").textContent="开始"};
}
}
function rem(){
var L=D.reminders=D.reminders||[];
function html(){return L.map(function(x,i){var dn=n(x.done);return '<div class="r" data-i="'+i+'" style="cursor:pointer"><span class="tg'+(dn?' on':'')+'"></span><div class="rm"><div class="rn" style="'+(dn?'text-decoration:line-through;color:#aaa':'')+'"><span>'+esc(x.title)+'</span><small>'+esc(x.time)+(x.p?' · 待同步':'')+'</small></div></div></div>'}).join("")||'<div class="empty">暂无提醒</div>'}
shell({title:"提醒事项",hb:"#fff",hf:"#ff9500",bg:"#fff",dark:0,body:'<div id="rl">'+html()+'</div><div class="gp" style="margin-top:12px"><small>新提醒</small><input id="rt" class="si2" placeholder="提醒内容" autocomplete="off"><input id="rw" class="si2" placeholder="时间，如 今晚20:00" autocomplete="off"><button class="sb2" id="ra" style="width:100%;margin-top:10px;background:#ff9500">添加</button></div>'});
function bind(){A.querySelectorAll("#rl .r").forEach(function(r){r.onclick=function(){var x=L[+r.dataset.i];x.done=n(x.done)?0:1;OUT.push("提醒事项·"+(x.done?"完成了":"取消完成了")+"："+x.title);sync();draw()}})}
function draw(){$("rl").innerHTML=html();bind()}
bind();
$("ra").onclick=function(){var t=$("rt").value.trim(),w=$("rw").value.trim();if(!t){toast("请填写提醒内容");return}L.push({title:t,time:w,done:0,p:1});OUT.push("提醒事项·添加了："+t+(w?"（"+w+"）":""));sync();$("rt").value="";$("rw").value="";draw();toast("已添加")};
}
function health(){
var H=D.health||{},st=Math.min(100,(parseFloat(H.steps)||0)/100);
shell({title:"健康",hb:"#f2f2f7",hf:"#ff2d55",bg:"#f2f2f7",dark:0,body:'<div class="gp" style="margin-top:12px"><small>今日步数</small><div style="font-size:1.8rem;font-weight:700;color:#ff9500">'+esc(H.steps)+' 步</div><div class="pg" style="margin:8px 0 0"><i style="width:'+st+'%;background:#ff9500"></i></div></div><div class="gp"><small>心率</small><div style="font-size:1.6rem;font-weight:700;color:#ff2d55">'+esc(H.hr)+' 次/分</div></div><div class="gp"><small>昨晚睡眠</small><div style="font-size:1.6rem;font-weight:700;color:#5856d6">'+esc(H.sleep)+'</div></div><div class="gp"><small>身体状态</small><div style="line-height:1.6">'+esc(H.note)+'</div></div>'});
}
function files(){
var L=D.files=D.files||[];
var rows=L.map(function(x,i){return '<button class="r" data-i="'+i+'"><div class="av" style="background:#2879db;border-radius:8px">▣</div><div class="rm"><div class="rn"><span>'+esc(x.name)+'</span><small>'+esc(x.time)+'</small></div><div class="rp">'+esc(x.size)+(x.p?' · 待同步':'')+'</div></div></button>'}).join("")||'<div class="empty">暂无文件</div>';
shell({title:"文件",hb:"#f7f7f7",hf:"#0a84ff",bg:"#fff",dark:0,body:rows+'<div class="gp" style="margin-top:12px"><small>新建文本文件</small><input id="fn1" class="si2" placeholder="文件名，如 台词.txt" autocomplete="off"><textarea id="fc1" class="si2" rows="3" placeholder="内容"></textarea><button class="sb2" id="fa1" style="width:100%;margin-top:10px">保存</button></div>'});
A.querySelectorAll(".r[data-i]").forEach(function(r){r.onclick=function(){var x=L[+r.dataset.i];OUT.push("文件·打开了 "+x.name);sync();
shell({title:esc(x.name),hb:"#f7f7f7",hf:"#0a84ff",bg:"#fff",dark:0,back:files,backTxt:"文件",body:'<div class="nbody">'+esc(x.content)+'</div>'})}});
$("fa1").onclick=function(){var nm=$("fn1").value.trim(),c=$("fc1").value.trim();if(!nm){toast("请填写文件名");return}L.unshift({name:nm,size:c.length+" 字",time:D.time,content:c,p:1});OUT.push("文件·新建了 "+nm+(c?"："+c.slice(0,40):""));sync();files()};
}
function store(){
var CAT=[["滴滴出行","出行 · 打车快车"],["微信读书","阅读 · 海量书籍"],["知乎","社区 · 问答"],["12306","出行 · 火车票"],["美图秀秀","摄影 · 修图拍照"],["Keep","健身 · 跑步训练"]];
function html(){return CAT.map(function(c,i){return '<div class="r"><div class="av" style="background:#0a84ff;border-radius:12px">'+esc(c[0].charAt(0))+'</div><div class="rm"><div class="rn"><span>'+esc(c[0])+'</span></div><div class="rp">'+esc(c[1])+'</div></div><button class="sb2 gt" data-i="'+i+'" style="background:'+(GOT[i]?'#e5e5ea;color:#8e8e93':'#0a84ff')+';padding:6px 14px">'+(GOT[i]?'已获取':'获取')+'</button></div>'}).join("")}
shell({title:"App Store",hb:"#fff",hf:"#0a84ff",bg:"#fff",dark:0,body:'<div style="padding:12px 16px;font-size:.78rem;color:#8e8e93">今日推荐（模拟下载，不会增加新图标）</div><div id="sl2">'+html()+'</div>'});
function bind(){A.querySelectorAll(".gt").forEach(function(b){b.onclick=function(){var i=+b.dataset.i;if(GOT[i])return;GOT[i]=1;OUT.push("App Store·获取了 "+CAT[i][0]+"（模拟）");sync();$("sl2").innerHTML=html();bind();toast("已获取（模拟）")}})}
bind();
}
function cc(on){$("cc").classList[on?"add":"remove"]("on")}
$("hot").onclick=function(){cc(!$("cc").classList.contains("on"))};
$("cc").onclick=function(e){if(e.target===$("cc"))cc(0)};
var ty=0;P.addEventListener("touchstart",function(e){ty=e.touches[0].clientY-P.getBoundingClientRect().top},{passive:true});
P.addEventListener("touchend",function(e){var y=e.changedTouches[0].clientY-P.getBoundingClientRect().top;if(ty<70&&y-ty>50)cc(1)},{passive:true});
$("tair").onclick=function(){AIR=AIR?0:1;this.classList.toggle("on",!!AIR);$("sig").textContent=AIR?"✈":"5G";OUT.push("控制中心·"+(AIR?"开启":"关闭")+"了飞行模式");sync();if(!AIR){HELD.splice(0).forEach(function(e,i){setTimeout(function(){fire(e)},1500*(i+1))})}};
$("tdnd").onclick=function(){DND=DND?0:1;this.classList.toggle("on",!!DND);OUT.push("控制中心·"+(DND?"开启":"关闭")+"了勿扰模式");sync()};
$("ttor").onclick=function(){this.classList.toggle("on");P.classList.toggle("torch")};
$("br").oninput=function(){P.style.filter="brightness("+(0.55+this.value/100*0.5)+")"};
/* 回复同步区 */
function sync(){
var t=OUT.length?"【手机回复】\n"+OUT.join("\n")+"\n（手机时间："+D.time+"）":"";
$("ot").value=t;$("oc").textContent=OUT.length+" 条";
}
$("cp").onclick=function(){
var t=$("ot").value;if(!t){toast("还没有回复内容");return}
function ok(){$("cp").textContent="已复制 ✓";setTimeout(function(){$("cp").textContent="复制"},1500)}
function fb(){$("ot").select();try{document.execCommand("copy");ok()}catch(e){toast("请长按文本手动复制")}}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else fb();
};
$("cl").onclick=function(){OUT=[];(D.orders||[]).forEach(function(x){x.p=0});(D.bills||[]).forEach(function(x){x.p=0});(D.events||[]).forEach(function(x){x.p=0});["moments","qzone","xhs","wb","dy","bili"].forEach(function(k){(D[k]||[]).forEach(function(x){x.p=0})});["wx","qq","sms"].forEach(function(k){(D[k]||[]).forEach(function(c){(c.msgs||[]).forEach(function(m){m[4]=""})})});sync()};
if(typeof window.sendPrompt==="function"){$("sp").style.display="block";$("sp").onclick=function(){var t=$("ot").value;if(t){window.sendPrompt(t);OUT=[];sync()}}}
})();
