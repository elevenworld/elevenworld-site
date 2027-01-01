// The five plates share one horizon. All coordinates are in print units (2 px each).
(function () {
  function draw(canvas, subject) {
    const g = canvas.getContext("2d");
    g.scale(2, 2);
    const W = canvas.width / 2, H = canvas.height / 2;
    const ink = "#264547", red = "#d85231", paper = "#f5efda";
    let seed = Array.from(subject).reduce((n, c) => n * 13 % 2147483647 + c.charCodeAt(0), 71);
    const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    function path(d, fill, stroke, width = 1) {
      const shape = new Path2D(d);
      if (fill) { g.fillStyle = fill; g.fill(shape); }
      if (stroke) { g.lineWidth = width; g.strokeStyle = stroke; g.stroke(shape); }
    }
    function line(x, y, x2, y2, stroke, width = 1) {
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x2, y2);
      g.lineWidth = width;
      g.strokeStyle = stroke;
      g.stroke();
    }
    function oval(x, y, a, b, fill, stroke, width = 1) {
      g.beginPath();
      g.ellipse(x, y, a, b, 0, 0, 2 * Math.PI);
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (stroke) { g.lineWidth = width; g.strokeStyle = stroke; g.stroke(); }
    }
    function wash(x, y, u, v, ...colors) {
      const grad = g.createLinearGradient(x, y, u, v);
      colors.forEach((c,i) => grad.addColorStop(i / (colors.length - 1), c));
      return grad;
    }
    function pine(x, y, h, color) {
      const tilt = (r() - .5) * h * .14;
      line(x,y,x+tilt,y-h,color,Math.max(.32,h*.018));
      for (let j = 0; j < 13; j++) {
        const t = (j+1) / 15, b = y-h+h*t, w = (.04+.17*t)*h*(.25+r()*.9);
        const a = x+tilt*(1-t);
        path(`M${a} ${b-h*.13}l${-w} ${h*.16}l${w} ${-h*.035}l${w*.91} ${h*.05}Z`, color);
      }
    }
    function hill(knots, floor, color, roughness, trees = 0) {
      const heights = [];
      function ridge(x,y,u,v,noise) {
        if (u-x <= 1) { heights[x]=y; heights[u]=v; return; }
        const mid = (x+u)>>1, top = (y+v)*.5 + (r()-.5)*noise;
        ridge(x,y,mid,top,noise*.64);
        ridge(mid,top,u,v,noise*.64);
      }
      for (let i=1; i<knots.length; i++)
        ridge(...knots[i-1], ...knots[i], roughness);
      const top = Math.min(...heights);
      g.save();
      g.beginPath();
      g.moveTo(0,floor);
      heights.forEach((y,x) => g.lineTo(x, Math.min(floor,y)));
      g.lineTo(W,floor);
      g.closePath();
      g.fillStyle = wash(0,top,0,floor,color+"ee",color+"b0",color+"10");
      g.fill();
      g.clip();
      for (let x=0; x<W; x+=.7) {
        const y=heights[Math.floor(x)], l=(floor-y)*r(), shade=heights[Math.max(0,Math.floor(x)-4)]>y;
        line(x,y,x-l*.58,y+l,shade?"#ffffdc24":"#122f3a1c",.3+r()*2.6);
      }
      g.restore();
      if (trees) {
        for (let x=0; x<W; x+=.5+r()*3) {
          const y = heights[Math.floor(x)];
          if (y<floor-1) pine(x,y+2,2+trees*r()**3,color);
        }
      }
    }
    function ripples(x, y, length, n, color) {
      for (let i=0; i<n; i++) {
        const u=x+(r()+r()-1)*length, v=y+r()**1.4*34;
        line(u,v,u+1+r()**3*length*.46,v,color,.2+r()*.85);
      }
    }
    function peaks() {
      const warm = subject==="archive", life = subject==="life", geo = subject==="geo";
      const soil = warm ? "#955746" : "#385d58";
      const mid = warm ? "#c58663" : "#75938a";
      const sunX = life ? 459 : 422;
      oval(sunX,82,life?33:23,life?33:23, wash(0,50,0,116,"#e34420","#f98b55"));
      hill([[0,206],[100,152],[171,170],[268,117],[353,161],[417,129],[479,148],[580,83],[618,108],[675,64],[720,85]],230,warm?"#dfb285":"#b9bcb0",27);
      hill([[0,168],[165,180],[240,161],[274,171],[340,137],[380,133],[451,174],[544,136],[624,125],[683,83],[720,94]],217,mid,18);
      if (geo || subject==="systems") return;
      hill([[0,128],[121,106],[205,136],[241,128],[292,169],[358,175],[423,207],[527,212],[593,169],[659,137],[720,116]],221,soil,18,4);
      hill([[0,143],[90,121],[200,161],[218,151],[289,188],[350,213],[501,241],[568,226],[620,187],[662,173],[720,127]],236,warm?"#763933":"#28484a",12,10);
      for (let j=0; j<350; j++) {
        const x=r()*W, y=196+r()**1.8*68;
        line(x,y,x+r()**4*91+1,y,r()<.52?"#f9f3daaa":"#39686932",.2+r()*.85);
      }
      ripples(sunX,198,40,105,"#db6a3945");
      if (life) {
        hill([[0,490],[535,302],[596,239],[654,230],[720,198]],283,ink,8,23);
        for (const [x,h] of [[652,56],[684,78],[696,51],[708,107]]) pine(x,254,h,"#153233");
        g.save();
        g.translate(411,217);
        path("M-32 -6 Q-9 -2 33 -8 L24 -2 Q9 0 -22 -1Z",ink);
        path("M-18 -5 Q-17 -16 2 -13 Q10 -12 11 -5Z","#49544a");
        path("M-18 -5 Q-16 -14 -10 -11 L-9 -5Z","#142d2e");
        path("M13 -5 Q13 -12 16 -15 L22 -12 L23 -6Z",red);
        path("M10 -14 L16 -19 L23 -15Z",ink);
        line(15,-13,32,3,ink,1);
        ripples(0,1,34,55,"#192d3042");
        g.restore();
      } else {
        g.strokeStyle="#734d3799";
        g.setLineDash([3,4]);
        oval(sunX,82,61,61,null,g.strokeStyle,.9);
        g.setLineDash([]);
        if (warm) {
          for(let i=0; i<7; i++)
            path(`M128 262 Q425 ${220-7*i} 756 ${32+7*i}`,null,"#fff4d7c9",.8);
        } else {
          path("M296 220L422 22L548 220ZM422 3V250M305 82H548M362 22H482V142H362Z",null,"#88643a99",.85);
          oval(422,82,107,107,null,"#80614099",.7);
          for(let i=0;i<12;i++) {
            const angle=i*Math.PI/6;
            oval(422+61*Math.cos(angle),82+61*Math.sin(angle),2,2,ink);
          }
        }
      }
      for(let i=0; i<6; i++) {
        g.save();
        g.translate(300+i*16, 89-18*Math.sin(i*.64)-i*2+r()*10);
        g.rotate((r()-.5)*.64);
        const s=.54+r()*.6;
        g.scale(s,s);
        path("M-7 -3Q-2 -3 0 0Q4 -5 8 -4Q3 -3 0 2Q-2 -1 -7 -3",ink);
        g.restore();
      }
    }

    function mesh() {
      const at = (u,v) => {
        const x = 121 + u*9 + v*3;
        const h = 100*Math.exp(-(((u-39)/11)**2 + ((v-5)/8)**2)) +
          57*Math.exp(-(((u-17)/9)**2 + ((v-11)/11)**2));
        return [x, 184+v*3-h*1.2+Math.sin(u*.18+v*.1)*8];
      };
      for (let v=0; v<34; v++) {
        for (let u=0; u<68; u++) {
          const a=at(u,v);
          line(...a,...at(u+1,v),v===11?"#c34325":"#11665ec4",v===11?1.5:.75);
          line(...a,...at(u,v+1),"#38685990",.7);
        }
      }
      for (const u of [17,39,54]) {
        const [x,y]=at(u,11);
        line(x,y,x,y-55,"#ba4e31",.75);
        oval(x,y,4,4,red,paper,1.3);
        oval(x,y-55,2,2,red);
      }
    }
    function layers() {
      g.save();
      g.translate(475,135);
      g.scale(.77,.73);
      g.translate(-475,-130);
      const plane = "M297 77L480 20L653 77L471 138Z";
      for (let i=3; i>=0; i--) {
        g.save();
        g.translate(0,i*34);
        path(plane,["#d0e0d6ed","#80a49cec","#4e7b75ec","#244643ec"][i],ink,1);
        for(let j=1; j<13; j++) {
          const a=j/13;
          line(297+183*a,77-57*a,471+182*a,138-61*a,"#2b5d567d",.7);
          line(297+174*a,77+61*a,480+173*a,20+57*a,"#f7f5e5bf",.65);
        }
        g.restore();
      }
      path("M348 76L470 114L562 83L508 66L451 84L416 73L506 43",null,red,2);
      for (const [x,y] of [[348,76],[470,114],[562,83],[506,43]]) {
        line(x,y,x,y+103,"#c0492aa0",.85);
        oval(x,y,4,4,red,paper,1);
      }
      g.restore();
    }

    function bamboo() {
      path("M-8 -6Q44 16 106 14M17 3Q45 22 55 56M300 1Q253 12 237 48",null,ink,1.5);
      for(let i=0;i<25;i++){
        g.save();
        const a=r();
        if(i<6){g.translate(300-a*60,3+a**2*42);g.scale(-1,1);}
        else g.translate(4+a*85,2+a*13);
        g.rotate(r()*1.9-.48);
        const s=.45+r()*.7;
        g.scale(s,s);
        path("M0 0Q28 4 48 28Q25 15 18 15Z",i%3?"#2b5044bc":"#183b3063");
        g.restore();
      }
    }

    function vignette() {
      g.fillStyle=wash(0,0,W,H,"#dedcc2","#f5ecd3","#becbbf");
      g.fillRect(0,0,W,H);
      if(subject==="step"){
        for (let i=0;i<9;i++) {
          oval(150,76,48+i*9,43+i*6,null,"#54756f5e",.7);
          oval(270,26,10+i*11,6+i*6,null,"#54756f50",.6);
        }
        for(const c of [ink,red]){
          g.save();g.translate(150,75);
          if(c===red) g.rotate(Math.PI);
          path("M-39 22Q-15 -7 -44 -1Q-48 -23 -17 -36Q-27 -32 -27 -47Q-15 -40 -7 -40Q10 -49 26 -34Q12 -33 2 -33Q-30 -23 -25 -3Q-17 23 -39 22Z",c);
          path("M-27 8Q-4 -4 -17 -11Q-13 1 -27 3M-27 -3Q-33 -20 -22 -29Q-36 -21 -27 -3",paper);
          oval(-34,10,1.5,1.5,paper);g.restore();
        }
      }else if(subject==="stroke"){
        for(let i=0;i<115;i++) {
          const t=r()*18;
          path(`M${52+r()*20} ${89+t}C80 ${82+t} 201 ${64+t} ${224+r()*23} ${60+t*1.12}`,null,"#142021bb",.2+r()*1.1);
        }
        path("M-8 -12L13 -16L106 54L92 66Z","#6b4934");
        path("M78 56L95 44L109 56L93 69Z",ink);
        path("M94 68Q102 85 146 83Q125 73 109 55Z",wash(109,55,125,83,"#ece1c8","#171c1a","#0c1212"));
        path("M241 103h15v18h-15zM244 107h9v3h-6v8h5v-5",null,red,2.3);
      }else if(subject==="timing"){
        hill([[0,48],[42,23],[84,77],[137,105],[194,99],[240,44],[267,50],[300,32]],126,"#86958b",14);
        hill([[0,49],[49,84],[103,98],[156,145],[239,108],[300,77]],147,ink,10,4);
        for (let i=0;i<6;i++) {
          const y=32+i*14;
          // Dui over Dui (䷹), with the third and sixth lines broken.
          if(i%3===0) {line(115,y,145,y,ink,6);line(155,y,185,y,ink,6);}
          else line(115,y,185,y,ink,6);
        }
        oval(220,29,14,14,red);
      }else{
        bamboo();
        line(157,0,157,33,ink,2);
        oval(157,35,6,7,null,ink,3);
        path("M120 104C143 71 118 41 157 38C196 41 171 71 194 104Z",wash(120,0,180,0,"#1f3430","#72735a","#283e39"),ink,.9);
        for(const y of [54,58,87,91,96])line(y<60?135:129,y,y<60?179:185,y,"#c7b688aa",1);
        oval(157,104,37,5,ink,"#aa9865",.9);
        line(157,104,157,139,red,1.3); oval(157,117,4,5,"#793829");
        for(let j=0;j<6;j++) line(157,121,157+r()*11-3,144-r()*5,red,1.1);
        for(let i=0;i<4;i++) oval(157,104,65+i*22,11+i*5,null,"#77633e60",.6);
      }
    }

    if (W===720) {
      g.globalAlpha = subject==="geo" || subject==="systems" ? .24 : 1;
      peaks();
      g.globalAlpha = 1;
      if (subject==="geo") mesh();
      if (subject==="systems") layers();
    } else vignette();

    const pixels = g.getImageData(0,0,canvas.width,canvas.height);
    const data = pixels.data;
    for (let i=0; i<data.length; i+=4) {
      if (!data[i+3]) continue;
      const grain = (r()+r()-1)*18;
      data[i]+=grain;
      data[i+1]+=grain;
      data[i+2]+=grain;
    }
    g.putImageData(pixels,0,0);
  }

  // The page and its drawing worker use the same seeded paths and paper grain.
  if (typeof document === "undefined") {
    self.onmessage = ({data: {key, width, height}}) => {
      const buffer = new OffscreenCanvas(width, height);
      draw(buffer, key);
      const bitmap = buffer.transferToImageBitmap();
      self.postMessage({key, bitmap}, [bitmap]);
    };
    return;
  }

  const script = document.currentScript.src;
  const prints = new Map();
  const pending = new Map();
  let worker;
  let canOffload = !!(window.Worker && window.OffscreenCanvas?.prototype.transferToImageBitmap);

  function stopWorker() {
    worker?.terminate();
    worker = null;
    canOffload = false;
    for (const resolve of pending.values()) resolve(null);
    pending.clear();
  }

  function requestPrint(key, width, height) {
    return new Promise(resolve => {
      pending.set(key, resolve);
      try {
        if (!worker) {
          worker = new Worker(script);
          worker.onmessage = ({data}) => {
            pending.get(data.key)(data.bitmap);
            pending.delete(data.key);
          };
          worker.onerror = worker.onmessageerror = stopWorker;
        }
        worker.postMessage({key, width, height});
      } catch {
        stopWorker();
      }
    });
  }

  async function makePrint(canvas, key) {
    if (canOffload) {
      const bitmap = await requestPrint(key, canvas.width, canvas.height);
      if (bitmap) return bitmap;
    }
    // Older browsers can paint the text first, then draw one plate per task.
    await new Promise(resolve => setTimeout(resolve, 0));
    const buffer = canvas.cloneNode(false);
    draw(buffer, key);
    return buffer;
  }

  async function paint(canvas) {
    const key = canvas.dataset.print;
    if (!prints.has(key)) prints.set(key, makePrint(canvas, key));
    const source = await prints.get(key);
    if (!canvas.isConnected || canvas.dataset.print !== key) return;
    canvas.getContext("2d").drawImage(source, 0, 0);
    canvas.removeAttribute("data-print");
  }

  window.ELEVEN_CHAPTER_ART = { paint };
})();
