# -*- coding: utf-8 -*-
import json, re
p='workspace/your_files/code.js'; s=open(p,encoding='utf-8').read()

def hx(c): return tuple(int(c[i:i+2],16) for i in (1,3,5))
def rgba(c,a):
    r,g,b=hx(c) if isinstance(c,str) else c
    return f"rgba({r}, {g}, {b}, {a})"

# id, mode, bg, text, sub, muted, surface, border, a1, a2, tag, star, particle, aurora(3), live
SKINS=[
 ("moonlight","light","#f2f5f9","#243044","#5d6b82","#93a1b5",(255,255,255),(203,214,229),"#7ea6d8","#a8c3e8","#5b84b8","#d9a441","126, 166, 216",("#a8c3e8","#c4b5e8","#a8d8c8"),"#3d9970"),
 ("nebula","dark","#070512","#f1ecff","#bdb2dd","#857ca8",(22,17,44),(150,120,255),"#8b5cf6","#22d3ee","#a78bfa","#f0c75e","167, 139, 250",("#8b5cf6","#22d3ee","#ec4899"),"#34d399"),
 ("quantum","dark","#020617","#e0f2fe","#93c5fd","#5b7ba6",(6,26,54),(56,189,248),"#0ea5e9","#22d3ee","#38bdf8","#facc15","56, 189, 248",("#0ea5e9","#2563eb","#22d3ee"),"#22d3ee"),
 ("aurora","dark","#031512","#e6fff5","#a7d8c5","#6f9a8a",(8,40,34),(52,211,153),"#10b981","#2dd4bf","#34d399","#fbbf24","52, 211, 153",("#10b981","#2dd4bf","#8b5cf6"),"#34d399"),
 ("ink","light","#f7f3ea","#26221c","#6b6255","#a39a8a",(255,252,245),(214,205,188),"#3f3a33","#b3402e","#a63d2d","#b3402e","90, 80, 70",("#d8cdb4","#c9b896","#b3402e"),"#5a7d5a"),
 ("monet","light","#f3f0f7","#3a3550","#716a8a","#a49dc0",(255,255,255),(216,208,232),"#9b8bd4","#7fb69e","#7c6bb8","#e2a63d","155, 139, 212",("#c4b5e8","#f2c4d8","#a8d8b9"),"#5a9e7d"),
 ("ukiyo","dark","#10182e","#f3ead8","#c2b89f","#8a826e",(26,38,68),(212,175,55),"#d64533","#e8b04b","#e8b04b","#e4572e","232, 176, 75",("#2e4a7a","#d64533","#e8b04b"),"#7fb69e"),
 ("mist","light","#eef4f1","#2c3e3a","#60756e","#96aba2",(252,254,252),(198,216,208),"#6fa08f","#93b8a8","#527d6d","#c99a3f","111, 160, 143",("#a8ccc0","#bcd8cc","#d8e8dc"),"#4d8f6d"),
 ("plain","light","#f6f3ee","#33302b","#716c63","#a8a299",(255,254,250),(224,218,206),"#8a8378","#a39a8b","#77705f","#c19a3f","150, 142, 128",("#e3d9c8","#d8cfc0","#e8e0d0"),"#6d8f6d"),
 ("dusk","dark","#141a24","#e2e8f0","#a3b0c2","#6f7d90",(28,38,54),(100,130,170),"#64748b","#7d93b2","#93a9c4","#d9a441","125, 147, 178",("#475569","#64748b","#7d93b2"),"#5aa87d"),
]

def block(sk, first=False):
    sid,mode,bg,text,sub,muted,surf,border,a1,a2,tag,star,particle,aurora,live=sk
    light = mode=="light"
    v={
     "--bg-base":bg,"--text-main":text,"--text-sub":sub,"--text-muted":muted,
     "--glass-bg":rgba(surf,0.74 if light else 0.72),
     "--glass-strong":rgba(surf,0.94),
     "--glass-border":rgba((255,255,255) if light else border,0.9 if light else 0.22),
     "--card-bg":rgba(surf,0.68 if light else 0.66),
     "--card-hover-bg":rgba(surf,0.97 if light else 0.92),
     "--card-border":rgba(border,0.85 if light else 0.2),
     "--card-hover-border":rgba(hx(a1),0.5),
     "--line-soft":rgba(border,0.55 if light else 0.22),
     "--pill-bg":rgba(surf,0.9 if light else 0.8),
     "--active-tab-bg":f"linear-gradient(135deg, {a1}, {a2})",
     "--active-tab-text":"#ffffff" if light else "#0b1020",
     "--btn-grad-start":a1,"--btn-grad-end":a2,
     "--btn-text":"#ffffff" if light else "#0b1020",
     "--title-grad-1":text,"--title-grad-2":a1,"--title-grad-3":a2,
     "--tag-bg":rgba(hx(tag),0.13 if not light else 0.14),
     "--tag-border":rgba(hx(tag),0.4),
     "--tag-text":tag,"--star-active":star,
     "--grid-line":rgba(border,0.1 if light else 0.07),
     "--aurora-1":rgba(hx(aurora[0]),0.3 if light else 0.24),
     "--aurora-2":rgba(hx(aurora[1]),0.24 if light else 0.18),
     "--aurora-3":rgba(hx(aurora[2]),0.18 if light else 0.16),
     "--particle-rgb":particle,"--live-dot":live,
     "--shadow-main":("0 24px 60px rgba(30, 41, 59, 0.07), 0 4px 14px rgba(30, 41, 59, 0.03)" if light
                      else f"0 24px 70px rgba(0, 0, 0, 0.55), 0 0 0 1px {rgba(hx(a1),0.08)}"),
     "--shadow-card":("0 8px 24px rgba(100, 116, 139, 0.13)" if light
                      else f"0 10px 28px rgba(0, 0, 0, 0.45), 0 0 18px {rgba(hx(a1),0.1)}"),
     "--modal-backdrop":"rgba(30, 41, 59, 0.35)" if light else "rgba(2, 6, 23, 0.68)",
    }
    assert len(v)==34, len(v)
    sel = ':root,\n    html[data-theme="moonlight"]' if first else f'html[data-theme="{sid}"]'
    lines="\n".join(f"      {k}: {val};" for k,val in v.items())
    return f"    {sel} {{\n{lines}\n    }}"

css="\n\n".join(block(sk, first=(i==0)) for i,sk in enumerate(SKINS))
css += r'''

    /* 新皮肤细节：宣纸淡墨用衬线标题，星云/极光微光晕（无大面积模糊） */
    html[data-theme="ink"] h1, html[data-theme="ink"] .brand-name,
    html[data-theme="ink"] .group-title {
      font-family: "Noto Serif SC", "Songti SC", "SimSun", serif;
      letter-spacing: 0.06em;
    }
    html[data-theme="ink"] .card { border-radius: 10px; }
    html[data-theme="nebula"] h1 { filter: drop-shadow(0 0 22px rgba(139, 92, 246, 0.35)); }
    html[data-theme="aurora"] h1 { filter: drop-shadow(0 0 20px rgba(45, 212, 191, 0.3)); }
    html[data-theme="quantum"] .edge-colo { filter: drop-shadow(0 0 14px rgba(34, 211, 238, 0.45)); }
    html[data-theme="ukiyo"] .card { border-radius: 12px; }
    html[data-theme="plain"] .aurora, html[data-theme="dusk"] .aurora { opacity: 0.55; }
'''

# replace old theme CSS: from :root, to end of matrix overrides (before next rule after .aurora opacity line)
start=s.index('    :root,\n    html[data-theme="light"] {')
end_marker='    html[data-theme="matrix"] .edge-colo { filter: drop-shadow(0 0 14px rgba(0,255,136,0.5)); }'
end=s.index(end_marker)+len(end_marker)
s=s[:start]+css+s[end:]

# html default + head script
s=s.replace('<html lang="zh-CN" data-theme="light">','<html lang="zh-CN" data-theme="moonlight">',1)
s=s.replace('var skins = ["light", "starlight", "ocean", "emerald", "sakura", "violet", "sunset", "mono", "cyber", "matrix", "auto"];',
            'var skins = ["moonlight", "nebula", "quantum", "aurora", "ink", "monet", "ukiyo", "mist", "plain", "dusk", "auto"];',1)
s=s.replace('? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "starlight" : "light")',
            '? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "nebula" : "moonlight")',1)
s=s.replace('return window.matchMedia("(prefers-color-scheme: dark)").matches ? "starlight" : "light";',
            'return window.matchMedia("(prefers-color-scheme: dark)").matches ? "nebula" : "moonlight";',1)

# THEMES list
themes='''    const THEMES = [
      { id: "moonlight", name: "月白清晖", icon: "🌙", swatch: "linear-gradient(135deg,#eef3fa,#a8c3e8)" },
      { id: "nebula", name: "星云幻境", icon: "🔮", swatch: "linear-gradient(135deg,#8b5cf6,#22d3ee)" },
      { id: "quantum", name: "量子深蓝", icon: "⚛", swatch: "linear-gradient(135deg,#0ea5e9,#020617)" },
      { id: "aurora", name: "极光边境", icon: "🌌", swatch: "linear-gradient(135deg,#10b981,#2dd4bf)" },
      { id: "ink", name: "宣纸淡墨", icon: "🖌", swatch: "linear-gradient(135deg,#f7f3ea,#b3402e)" },
      { id: "monet", name: "莫奈花园", icon: "🪷", swatch: "linear-gradient(135deg,#c4b5e8,#a8d8b9)" },
      { id: "ukiyo", name: "浮世绘", icon: "🌊", swatch: "linear-gradient(135deg,#1d2c4e,#d64533)" },
      { id: "mist", name: "雾青山水", icon: "🌫", swatch: "linear-gradient(135deg,#dfece5,#6fa08f)" },
      { id: "plain", name: "晨雾米白", icon: "🕊", swatch: "linear-gradient(135deg,#f6f3ee,#cbbfa8)" },
      { id: "dusk", name: "夜幕灰蓝", icon: "🌆", swatch: "linear-gradient(135deg,#475569,#141a24)" },
      { id: "auto", name: "跟随系统", icon: "◑", swatch: "linear-gradient(135deg,#f2f5f9 50%,#070512 50%)" },
    ];'''
s=re.sub(r'    const THEMES = \[.*?\n    \];', themes, s, count=1, flags=re.S)

s=s.replace('// 皮肤：10 套（清新浅色/暖金深空/深海蓝/翡翠森系/樱花粉/紫夜霓虹/落日橘/极简黑白/赛博霓虹/矩阵终端），顶部菜单切换并记住选择。',
            '// 皮肤：10 套（月白清晖/星云幻境/量子深蓝/极光边境/宣纸淡墨/莫奈花园/浮世绘/雾青山水/晨雾米白/夜幕灰蓝）+ 跟随系统，顶部菜单切换并记住选择。',1)

# i18n skin rows: replace old 10 rows with new 10 (13 cols each)
NEW_ROWS=[
 ["月白清晖","Moonlight","月明かり","달빛","Clair de lune","Mondlicht","Luz de luna","Chiaro di luna","Luar","Лунный свет","Maanlicht","Blask księżyca","Månsken"],
 ["星云幻境","Nebula","星雲","성운","Nébuleuse","Nebel","Nebulosa","Nebulosa","Nebulosa","Туманность","Nevel","Mgławica","Nebulosa"],
 ["量子深蓝","Quantum Blue","量子ブルー","양자 블루","Bleu quantique","Quantenblau","Azul cuántico","Blu quantistico","Azul quântico","Квантовый синий","Quantumblauw","Kwantowy błękit","Kvantblå"],
 ["极光边境","Aurora","オーロラ","오로라","Aurore boréale","Polarlicht","Aurora","Aurora","Aurora","Северное сияние","Poollicht","Zorza polarna","Norrsken"],
 ["宣纸淡墨","Ink Wash","水墨","수묵","Encre de Chine","Tusche","Tinta china","Inchiostro","Tinta da China","Тушь","Inkt","Tusz","Bläck"],
 ["莫奈花园","Monet Garden","モネの庭","모네의 정원","Jardin de Monet","Monets Garten","Jardín de Monet","Giardino di Monet","Jardim de Monet","Сад Моне","Tuin van Monet","Ogród Moneta","Monets trädgård"],
 ["浮世绘","Ukiyo-e","浮世絵","우키요에","Ukiyo-e","Ukiyo-e","Ukiyo-e","Ukiyo-e","Ukiyo-e","Укиё-э","Ukiyo-e","Ukiyo-e","Ukiyo-e"],
 ["雾青山水","Misty Hills","霧の山水","안개 산수","Collines brumeuses","Neblige Hügel","Colinas brumosas","Colline nebbiose","Colinas nebulosas","Туманные холмы","Mistige heuvels","Mgliste wzgórza","Dimmiga kullar"],
 ["晨雾米白","Morning Mist","朝霧","아침 안개","Brume matinale","Morgennebel","Niebla matinal","Nebbia mattutina","Névoa matinal","Утренний туман","Ochtendmist","Poranna mgła","Morgondimma"],
 ["夜幕灰蓝","Dusk","夕暮れ","황혼","Crépuscule","Dämmerung","Atardecer","Crepuscolo","Crepúsculo","Сумерки","Schemering","Zmierzch","Skymning"],
]
old_names=["清新浅色","暖金深空","深海蓝","翡翠森系","樱花粉","紫夜霓虹","落日橘","极简黑白","赛博霓虹","矩阵终端"]
for old,new in zip(old_names,NEW_ROWS):
    pat=re.compile(r'\["'+old+r'"(?:,\s*"(?:[^"\\]|\\.)*"){12}\]')
    s,n=pat.subn(json.dumps(new,ensure_ascii=False),s,count=1)
    assert n==1, old

open(p,'w',encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js','w',encoding='utf-8').write(s)
print('skins v2 patched')
